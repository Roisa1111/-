from io import BytesIO
import base64
import logging

from PIL import Image
import requests

if __package__:
    from .image_urls import image_mimetype
else:
    from image_urls import image_mimetype


GEMINI_IMAGE_URL = 'https://router-api.xiu.ai/v1beta/models/gemini-3.1-flash-image:generateContent'
logger = logging.getLogger('jiji-zhazha.xiuai')


class FeatureImageError(ValueError):
    def __init__(self, message, status=502):
        super().__init__(message)
        self.status = status


def feature_image_input(source, mimetype):
    if mimetype != 'image/gif':
        return source.read_bytes(), mimetype

    # Gemini accepts PNG input. Use the first frame of an uploaded GIF.
    with Image.open(source) as image:
        frame = image.convert('RGBA')
        frame.thumbnail((1600, 1600))
        with BytesIO() as output:
            frame.save(output, format='PNG')
            return output.getvalue(), 'image/png'


def generate_feature_image(source, judgment, api_key):
    try:
        image, mimetype = feature_image_input(source, judgment['mimetype'])
    except (OSError, Image.DecompressionBombError) as error:
        raise FeatureImageError('无法读取原图，请重新上传图片。', 400) from error

    name = judgment['name']
    subtitle = judgment['subtitle']
    features = '、'.join(judgment['features']) or '请以原图中清楚可见的特征为准'
    prompt = f'''以上传图片为底图，制作一张横版 3:2 鸟类特征判断图。
标题用简体中文「{name}」，在标题下方以小字显示「{subtitle}」（为空时省略）。
本次识别提取的特征标签参考：{features}。
本次识别依据：{judgment['reason']}。

保留原图里同一只鸟的朝向、姿态、体型及可见羽色。不要用另一张同物种照片替换它，
也不要补画被遮挡的身体部位。仅标注原照片中清楚可见的两个到四个特征，
能确认的特征不足两个时可以更少。青色细引线末端加小圆点，每条引线指向正确部位。
画面使用深青色低干扰背景，左上角为大号白色中文标题，周围留足空白放置清晰短标签。
标签与鸟体保留间距，不挡住鸟或互相重叠。文字只使用标题、副标题与中文短标签，
不加角标、置信度或无关装饰。只输出一张成品图。'''

    payload = {
        'contents': [{'role': 'user', 'parts': [
            {'text': prompt},
            {'inlineData': {'mimeType': mimetype, 'data': base64.b64encode(image).decode('ascii')}},
        ]}],
        'generationConfig': {
            'responseModalities': ['TEXT', 'IMAGE'],
            'imageConfig': {'aspectRatio': '3:2', 'imageSize': '1K'},
        },
    }
    try:
        with requests.Session() as session:
            session.trust_env = False
            response = session.post(GEMINI_IMAGE_URL, headers={'x-goog-api-key': api_key},
                                    json=payload, timeout=(10, 90), allow_redirects=False)
    except requests.Timeout as error:
        raise FeatureImageError('特征图生成超时，请稍后重试。', 504) from error
    except requests.RequestException as error:
        raise FeatureImageError('暂时无法连接特征图生成服务。') from error

    if response.status_code != 200:
        logger.warning('XiuAI Gemini HTTP status=%s request_id=%s', response.status_code,
                       response.headers.get('x-oneapi-request-id'))
        if response.status_code in (401, 402, 403):
            raise FeatureImageError('无法调用生图模型，请检查 XiuAI 的模型权限和额度。')
        if response.status_code == 429:
            raise FeatureImageError('特征图生成请求过多，请稍后重试。', 429)
        raise FeatureImageError('特征图生成服务暂时不可用，请稍后重试。')

    try:
        for candidate in response.json().get('candidates', []):
            for part in candidate.get('content', {}).get('parts', []):
                if part.get('thought'):
                    continue
                inline = part.get('inlineData') or part.get('inline_data')
                if inline:
                    generated = base64.b64decode(inline['data'], validate=True)
                    image_mimetype(generated[:16])
                    return generated
    except (AttributeError, KeyError, TypeError, ValueError) as error:
        raise FeatureImageError('生成服务返回的图片无法读取。') from error
    raise FeatureImageError('生图模型没有返回图片，请稍后重试。')
