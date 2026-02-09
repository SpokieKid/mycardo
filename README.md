# AI 人设卡片 (AI Persona Card)

> Second Me A2A 黑客松参赛项目

用 Second Me 的用户 context 生成专属 AI 人设卡片——让 AI 秒懂你。

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`：
- `SECONDME_CLIENT_ID` - Second Me 开发者平台获取
- `SECONDME_CLIENT_SECRET` - Second Me 开发者平台获取
- `OPENAI_API_KEY` - OpenAI API 密钥

### 3. 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:3000

### 4. Demo 模式

不需要配置即可体验：http://localhost:3000/demo

## 📁 项目结构

```
src/
├── app/
│   ├── page.tsx          # 首页（登录入口）
│   ├── card/page.tsx     # 卡片展示页
│   ├── demo/page.tsx     # Demo 模式
│   └── api/
│       ├── auth/login/   # OAuth2 登录
│       ├── auth/callback/# OAuth2 回调
│       └── persona/      # 获取人设数据
├── components/
│   └── PersonaCard.tsx   # 人设卡片组件
└── lib/
    ├── secondme.ts       # Second Me API 封装
    └── persona.ts        # AI 人设生成逻辑
```

## 🎯 功能

- [x] Second Me OAuth2 登录
- [x] AI 分析用户 context 生成人设
- [x] 精美卡片展示
- [x] 一键保存为图片
- [x] 分享链接
- [x] Demo 模式

## 🛠 技术栈

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- html2canvas
- OpenAI GPT-4o-mini

## 📝 开发者注册

1. 前往 https://develop.second.me/ 注册
2. 创建应用，获取 Client ID 和 Client Secret
3. 设置回调 URL: `http://localhost:3000/api/auth/callback`

## 🚀 部署

推荐使用 Vercel 一键部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/ai-persona-card)

## License

MIT
