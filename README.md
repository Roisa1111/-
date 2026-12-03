# 叽叽喳喳 · 江西鸟类科普交互网站

React + Vite 前端，Python Flask 后端，鸟类资料暂存于 `backend/data/birds.json`。

## 运行

### 1. 启动 Flask API

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate       # Windows 使用 .venv\\Scripts\\activate
pip install -r requirements.txt
python app.py
```

API 默认运行在 `http://localhost:5000`。前端默认读取 `VITE_API_BASE_URL`，未设置时回退到这个地址。

### 2. 启动 React 前端

```bash
cd frontend
npm install
npm run dev
```

打开 Vite 输出的本地地址，默认是 `http://localhost:5173`。

## 已完成

- 首页主题展示，含江西观鸟引导内容
- 8 种江西鸟类图鉴，支持搜索和点击详情
- 详情弹层，包含鸟类图片、拉丁名、栖息地、季节与科普介绍
- AI 识鸟支持本地选择、拖拽、剪贴板粘贴和公开图片 URL，添加后显示预览
- XiuAI 图片识别，返回最多 3 个候选鸟种、识别依据、置信度和匹配到的科普资料
- 确认鸟种后，用 `gemini-3.1-flash-image` 根据原图生成可下载的特征判断图
- 鄱阳湖、婺源、南矶湿地探索卡片
- 桌面端与手机端响应式布局

## AI 识鸟配置

将 `XIUAI_API_KEY` 写入 `backend/.env` 或设为后端环境变量。`/api/identify` 会把图片转换为 Base64 Data URL，并发送到 XiuAI 的 `/v1/responses` 接口。默认模型为 `gpt-6.2-astra`，可用 `XIUAI_MODEL` 指定密钥有权调用的其他视觉模型。

生成特征判断图也使用 `XIUAI_API_KEY`。配置模型权限时需包含 `gemini-3.1-flash-image`。

## Render 部署参数

### Flask Web Service

- Root Directory: `.`
- Build Command: `pip install -r backend/requirements.txt`
- Start Command: `gunicorn --chdir backend --timeout 120 app:app`
- Environment: `CORS_ORIGINS=https://你的前端服务.onrender.com`，`XIUAI_API_KEY`，可选 `XIUAI_MODEL`

Render 会自动注入 `PORT`，后端会读取该端口并在生产环境保持 debug 关闭。

### React Static Site

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment: `VITE_API_BASE_URL=https://你的后端服务.onrender.com/api`
