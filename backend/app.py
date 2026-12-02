from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.exceptions import RequestEntityTooLarge
from pathlib import Path
import base64
import json
import logging
import os
import re
import uuid
import requests

BASE = Path(__file__).resolve().parent
DATA = BASE / 'data' / 'birds.json'
UPLOADS = BASE / 'uploads'
app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024
cors_origins = os.getenv('CORS_ORIGINS', '*')
if cors_origins != '*':
    cors_origins = [origin.strip() for origin in cors_origins.split(',') if origin.strip()]
    frontend_origin = 'https://jiji-zhazha-web.onrender.com'
    if frontend_origin not in cors_origins:
        cors_origins.append(frontend_origin)
CORS(app, resources={r'/api/*': {'origins': cors_origins}, r'/uploads/*': {'origins': cors_origins}})
UPLOADS.mkdir(exist_ok=True)
logger = logging.getLogger('jiji-zhazha.deepseek')
SUPPORTED_IMAGE_TYPES = {'image/jpeg', 'image/png', 'image/gif', 'image/webp'}
DEEPSEEK_URL = 'https://api.deepseek.com/chat/completions'

@app.errorhandler(RequestEntityTooLarge)
def request_too_large(_error):
    return jsonify({'error': '图片大小不能超过 10MB'}), 413

def birds():
    return json.loads(DATA.read_text(encoding='utf-8'))

@app.get('/health')
@app.get('/api/health')
def health():
    return jsonify({'status':'ok','service':'叽叽喳喳 API'})

@app.get('/api/birds')
def list_birds():
    return jsonify(birds())

@app.get('/api/birds/<bird_id>')
def get_bird(bird_id):
    item = next((b for b in birds() if b['id'] == bird_id), None)
    return (jsonify(item), 200) if item else (jsonify({'error':'未找到该鸟类'}), 404)

def image_data_url(image):
    encoded = base64.b64encode(image.read()).decode('ascii')
    media_type = image.mimetype or 'image/jpeg'
    return f'data:{media_type};base64,{encoded}'

def safe_response_details(response):
    try:
        details = response.json()
    except ValueError:
        details = response.text
    if isinstance(details, dict) and isinstance(details.get('error'), dict):
        details = details['error']
    details = re.sub(r'Bearer\s+[^\s,]+', 'Bearer [REDACTED]', str(details))
    details = re.sub(r'(?i)(api[ _-]*key\s*:\s*)[^,\s)]+', r'\1[REDACTED]', details)
    details = re.sub(r'(?i)\bsk-[A-Za-z0-9_-]+\b', 'sk-[REDACTED]', details)
    return details[:600]

def deepseek_session():
    session = requests.Session()
    session.trust_env = False
    return session

def bird_reference(data):
    return '\n'.join(
        f"- id: {item['id']} | name: {item['name']} | latin: {item['latin']} | "
        f"tag: {item['tag']} | habitat: {item['habitat']} | profile: {item['short']} {item['description']}"
        for item in data
    )

def parse_model_json(content):
    text = (content or '').strip()
    if text.startswith('```'):
        text = text.split('\n', 1)[1] if '\n' in text else text
        text = text.rsplit('```', 1)[0].strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start, end = text.find('{'), text.rfind('}')
        if start >= 0 and end > start:
            return json.loads(text[start:end + 1])
        raise

def normalize_identification(payload, data):
    payload = payload if isinstance(payload, dict) else {}
    by_id = {item['id']: item for item in data}
    raw_bird = payload.get('bird', {})
    raw_bird = raw_bird if isinstance(raw_bird, dict) else {}
    bird_id = raw_bird.get('id')
    matched = by_id.get(bird_id)
    status = payload.get('status', 'identified') if isinstance(payload, dict) else 'identified'
    bird_name = str(raw_bird.get('name') or raw_bird.get('chinese_name') or (matched['name'] if matched else '')).strip()
    english_name = str(raw_bird.get('english_name') or raw_bird.get('english') or raw_bird.get('latin') or (matched['latin'] if matched else '')).strip()
    if status == 'unknown' or not bird_name:
        matched = None
        status = 'unknown'

    raw_candidates = payload.get('candidates', [])
    candidates = []
    if isinstance(raw_candidates, list):
        for candidate in raw_candidates[:3]:
            if not isinstance(candidate, dict):
                continue
            candidate_name = str(candidate.get('name') or candidate.get('chinese_name') or '').strip()
            if not candidate_name:
                continue
            candidate_id = str(candidate.get('id') or candidate.get('english_name') or candidate_name).strip()
            item = by_id.get(candidate.get('id'))
            try:
                confidence = max(0, min(1, float(candidate.get('confidence', 0))))
            except (TypeError, ValueError):
                confidence = 0
            candidates.append({
                'id': candidate_id,
                'name': candidate_name,
                'english_name': str(candidate.get('english_name') or candidate.get('english') or candidate.get('latin') or '').strip(),
                'confidence': confidence,
                'reason': str(candidate.get('reason', ''))[:240],
                'data': item,
            })
    if bird_name and not any(candidate['id'] == (matched['id'] if matched else bird_id or english_name or bird_name) for candidate in candidates):
        try:
            confidence = max(0, min(1, float(raw_bird.get('confidence', 0))))
        except (TypeError, ValueError):
            confidence = 0
        candidates.insert(0, {
            'id': matched['id'] if matched else (bird_id or english_name or bird_name),
            'name': matched['name'] if matched else bird_name,
            'english_name': english_name or (matched.get('latin', '') if matched else ''),
            'confidence': confidence,
            'reason': str(raw_bird.get('reason', ''))[:240],
            'data': matched,
        })
    result_id = matched['id'] if matched else (bird_id or english_name or bird_name)
    return {
        'status': status,
        'bird': {
            'id': result_id,
            'name': matched['name'] if matched else bird_name,
            'english_name': english_name or (matched.get('latin', '') if matched else ''),
            'confidence': next((c['confidence'] for c in candidates if c['id'] == result_id), 0),
            'data': matched,
        } if bird_name else None,
        'reason': str(payload.get('reason', '图片中的鸟类特征不足以完成可靠识别'))[:500],
        'candidates': candidates[:3],
    }

@app.post('/api/identify')
def identify():
    image = request.files.get('image')
    if not image:
        return jsonify({'error':'请上传图片'}), 400
    if image.mimetype not in SUPPORTED_IMAGE_TYPES:
        return jsonify({'error':'请上传 JPG、PNG、GIF 或 WebP 图片'}), 400
    api_key = os.getenv('DEEPSEEK_API_KEY', '').strip()
    if not api_key:
        return jsonify({'error':'服务器尚未配置 DeepSeek API Key'}), 503
    suffix = Path(image.filename or '').suffix.lower() or '.jpg'
    saved = UPLOADS / f'{uuid.uuid4().hex}{suffix}'
    image.save(saved)
    data = birds()
    image.seek(0)
    prompt = f'''你是江西鸟类野外识别助手。请只根据图片中可见的真实特征进行判断，不要猜测图片之外的信息。
以下是本地鸟类资料，可用于补充已知物种的栖息地和科普信息，但不要把识别结果限制在这份资料内：
{bird_reference(data)}

请返回严格 JSON，不要 Markdown，不要额外文字：
{{"status":"identified 或 unknown","bird":{{"id":"稳定的英文名或物种标识","name":"鸟类中文名称","english_name":"鸟类英文名称","confidence":0.0,"reason":"基于羽色、体型、嘴、姿态、栖息环境等可见特征的识别依据"}},"reason":"整体判断说明","candidates":[{{"id":"英文名或物种标识","name":"中文名称","english_name":"英文名称","confidence":0.0,"reason":"该候选与图片特征的匹配依据"}}]}}
要求：可以返回本地资料以外的鸟类；candidates 最多 3 个并按置信度降序；confidence 必须是 0 到 1 的数字；如果看不到鸟、图片不是鸟或无法可靠判断鸟种，status 返回 unknown，bird 返回 null，candidates 可以为空，不要编造鸟名。'''
    payload = {
        'model': 'deepseek-flash',
        'messages': [{
            'role': 'user',
            'content': [
                {'type': 'text', 'text': prompt},
                {'type': 'image_url', 'image_url': {'url': image_data_url(image), 'detail': 'auto'}},
            ],
        }],
        'temperature': 0.1,
        'max_tokens': 900,
    }
    try:
        response = deepseek_session().post(
            DEEPSEEK_URL,
            headers={'Authorization': f'Bearer {api_key}', 'Content-Type': 'application/json'},
            json=payload,
            timeout=(10, 60),
        )
    except requests.Timeout as error:
        logger.error('DeepSeek request timeout error=%s', type(error).__name__)
        return jsonify({'error':'DeepSeek 识别请求超时，请稍后重试'}), 504
    except requests.RequestException as error:
        logger.error('DeepSeek request failed error_type=%s details=%s', type(error).__name__, str(error)[:300])
        return jsonify({'error':'DeepSeek 识别服务暂时不可用，请稍后重试'}), 502
    if not response.ok:
        logger.error(
            'DeepSeek API error status=%s details=%s',
            response.status_code,
            safe_response_details(response),
        )
    if response.status_code == 401:
        return jsonify({'error':'DeepSeek API Key 无效，请检查后端环境变量'}), 502
    if response.status_code == 429:
        return jsonify({'error':'DeepSeek API 请求频率受限，请稍后重试'}), 429
    if not response.ok:
        return jsonify({'error':'DeepSeek API 调用失败，请稍后重试'}), 502
    try:
        completion = response.json()['choices'][0]['message']['content']
        result = normalize_identification(parse_model_json(completion), data)
    except (KeyError, IndexError, TypeError, ValueError, json.JSONDecodeError):
        logger.error('DeepSeek response parse failed status=%s details=%s', response.status_code, safe_response_details(response))
        return jsonify({'error':'DeepSeek 返回内容无法解析，请稍后重试'}), 502
    result['image_url'] = f'/uploads/{saved.name}'
    return jsonify(result)

@app.get('/uploads/<name>')
def uploads(name):
    return send_from_directory(UPLOADS, name)

if __name__ == '__main__':
    port = int(os.getenv('PORT', '5000'))
    debug = os.getenv('FLASK_DEBUG', '0').lower() in {'1', 'true', 'yes'}
    app.run(host='0.0.0.0', port=port, debug=debug)
