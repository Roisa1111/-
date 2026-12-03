from http.client import HTTPConnection, HTTPException
from ipaddress import ip_address, ip_network
from time import monotonic
from urllib.parse import quote, urljoin, urlsplit
import socket
import ssl

from requests.certs import where


MAX_IMAGE_BYTES = 10 * 1024 * 1024
REDIRECT_STATUSES = {301, 302, 303, 307, 308}
GLOBAL_IPV6 = ip_network('2000::/3')
TLS_CONTEXT = ssl.create_default_context(cafile=where())


class ImageUrlError(ValueError):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def is_public_address(address):
    ip = ip_address(address)
    if not ip.is_global or ip.is_multicast or ip.is_reserved:
        return False
    if ip.version == 6:
        return ip in GLOBAL_IPV6 and not (ip.sixtofour or ip.teredo)
    return True


def parse_address(url):
    if not isinstance(url, str) or not url or len(url) > 2048 or any(ord(char) < 33 or ord(char) == 127 for char in url):
        raise ImageUrlError('请输入有效的图片链接。')
    try:
        address = urlsplit(url)
        port = {'http': 80, 'https': 443}.get(address.scheme)
        if not port or not address.hostname or address.username is not None or address.port not in (None, port):
            raise ValueError
        host = address.hostname.rstrip('.').encode('idna').decode('ascii')
        if not host or '%' in host or '\\' in host:
            raise ValueError
    except ValueError:
        raise ImageUrlError('请使用公开的 HTTP 或 HTTPS 图片链接。') from None

    target = quote(address.path or '/', safe="/%:@!$&'()*+,;=-._~")
    if address.query:
        target += '?' + quote(address.query, safe="/%?:@!$&'()*+,;=-._~[]")
    return host, port, target


def remaining_time(deadline):
    remaining = deadline - monotonic()
    if remaining <= 0:
        raise TimeoutError
    return min(5, remaining)


def connect_to_public_host(host, port, deadline):
    addresses = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    if not addresses or any(not is_public_address(entry[4][0]) for entry in addresses):
        raise ImageUrlError('图片链接必须指向公开的网络地址。')

    # Connect directly to a validated address, keeping the original host for TLS and HTTP.
    for family, socktype, proto, _, address in addresses:
        stream = socket.socket(family, socktype, proto)
        try:
            stream.settimeout(remaining_time(deadline))
            stream.connect(address)
            if port == 443:
                stream.settimeout(remaining_time(deadline))
                stream = TLS_CONTEXT.wrap_socket(stream, server_hostname=host)
            return stream
        except OSError:
            stream.close()
    raise OSError('Could not connect to image host')


def image_mimetype(header):
    if header.startswith(b'\xff\xd8\xff'):
        return 'image/jpeg'
    if header.startswith(b'\x89PNG\r\n\x1a\n'):
        return 'image/png'
    if header.startswith((b'GIF87a', b'GIF89a')):
        return 'image/gif'
    if header.startswith(b'RIFF') and header[8:12] == b'WEBP':
        return 'image/webp'
    raise ImageUrlError('链接需要直接指向 JPG、PNG、GIF 或 WebP 图片。')


def fetch_public_image(url):
    deadline = monotonic() + 12
    for _ in range(4):
        host, port, target = parse_address(url)
        connection = HTTPConnection(host, port)
        try:
            with connect_to_public_host(host, port, deadline) as stream:
                connection.sock = stream
                stream.settimeout(remaining_time(deadline))
                connection.request('GET', target, headers={
                    'Accept': 'image/*',
                    'User-Agent': 'JijiZhazha/1.0 (bird photo import)',
                })
                with connection.getresponse() as response:
                    location = response.getheader('location')
                    if response.status in REDIRECT_STATUSES and location:
                        try:
                            url = urljoin(url, location)
                        except ValueError:
                            raise ImageUrlError('图片链接的跳转地址无效。') from None
                        continue
                    if response.status != 200:
                        raise ImageUrlError('图片地址无法访问，请检查链接或使用本地上传。', 502)
                    if response.length is not None and response.length > MAX_IMAGE_BYTES:
                        raise ImageUrlError('图片大小不能超过 10MB。', 413)

                    stream.settimeout(remaining_time(deadline))
                    data = bytearray(response.read(16))
                    mimetype = image_mimetype(data)
                    while True:
                        stream.settimeout(remaining_time(deadline))
                        chunk = response.read1(min(65536, MAX_IMAGE_BYTES + 1 - len(data)))
                        if not chunk:
                            return bytes(data), mimetype
                        data.extend(chunk)
                        if len(data) > MAX_IMAGE_BYTES:
                            raise ImageUrlError('图片大小不能超过 10MB。', 413)
        except (OSError, HTTPException, UnicodeError) as error:
            raise ImageUrlError('无法加载图片链接，请检查地址或使用本地上传。', 502) from error
        finally:
            connection.close()

    raise ImageUrlError('图片链接跳转过多，请使用图片的直接地址。')
