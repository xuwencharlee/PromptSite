# PromptSite 🪄 - AI 网站生成工具

一个基于 React + Tailwind + Express + DeepSeek API 的智能网站生成工具。只需一句话描述，AI 即可自动生成完整的 HTML 网站。

## ✨ 功能特性

- 🤖 **AI 驱动**：使用 DeepSeek API 生成网站代码
- 🎨 **多种风格**：支持极简、科技、霓虹、商务四种设计风格
- 💻 **实时预览**：生成的网站可在右侧实时预览
- 📝 **代码高亮**：使用 Prism.js 展示语法高亮的代码
- 📦 **一键导出**：支持复制代码或下载 ZIP 文件
- 🌈 **精美 UI**：科技感设计，霓虹蓝渐变背景，流畅动画效果

## 🏗️ 项目结构

```
PromptSite/
├── client/                 # 前端 React 应用
│   ├── src/
│   │   ├── App.jsx        # 主应用组件
│   │   ├── main.jsx       # 入口文件
│   │   ├── index.css      # 全局样式
│   │   └── prism-setup.js # 代码高亮配置
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js     # Vite 配置
│   └── tailwind.config.js # Tailwind 配置
│
├── server/                # 后端 Express 服务器
│   ├── server.js          # 服务器主文件
│   ├── package.json
│   └── .env               # 环境变量（需要自己创建）
│
└── README.md
```

## 🚀 快速开始

### 前置要求

- Node.js >= 16.0.0
- npm 或 yarn
- DeepSeek API Key（[获取地址](https://platform.deepseek.com/api_keys)）

### 安装步骤

#### 1. 安装后端依赖

```bash
cd server
npm install
```

#### 2. 配置环境变量

在 `server` 目录下创建 `.env` 文件：

```env
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_MODEL=deepseek-chat
PORT=3001
```

**重要**：请将 `your_deepseek_api_key_here` 替换为你的 DeepSeek API Key。

**验证 API Key**：服务器启动后，访问 `http://localhost:3001/api/validate` 可以验证 API Key 是否有效。

#### 3. 安装前端依赖

```bash
cd ../client
npm install
```

### 运行项目

#### 启动后端服务器

```bash
cd server
npm start
# 或
node server.js
```

服务器将在 `http://localhost:3001` 启动。

#### 启动前端开发服务器

在新终端窗口中：

```bash
cd client
npm run dev
```

前端将在 `http://localhost:5173` 启动。

## 📖 使用说明

1. **打开浏览器**：访问 `http://localhost:5173`
2. **输入描述**：在输入框中描述你想要的网站（例如："我想做一个摄影展示网站"）
3. **选择风格**：从下拉菜单中选择设计风格
4. **生成网站**：点击"生成网站"按钮，等待 AI 生成
5. **查看结果**：
   - 左侧查看生成的 HTML 代码（带语法高亮）
   - 右侧实时预览生成的网站
6. **导出网站**：
   - 点击"复制代码"将代码复制到剪贴板
   - 点击"下载 ZIP"下载包含 HTML 的压缩包

## 🛠️ 技术栈

### 前端
- **React 18** - UI 框架
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Framer Motion** - 动画库
- **Prism.js** - 代码高亮
- **Axios** - HTTP 客户端
- **JSZip** - ZIP 文件生成

### 后端
- **Node.js** - 运行时环境
- **Express** - Web 框架
- **DeepSeek API** - AI 模型接口（兼容 OpenAI 格式）
- **CORS** - 跨域支持
- **dotenv** - 环境变量管理

## 📦 生产环境构建

### 构建前端

```bash
cd client
npm run build
```

构建产物将生成在 `client/dist` 目录。

### 部署建议

- **后端**：可部署到 Heroku、Railway、Vercel Functions 等平台
- **前端**：可部署到 Vercel、Netlify、GitHub Pages 等平台

**注意**：部署时需要配置环境变量，确保 API Key 安全。

## 🔧 配置说明

### 前端配置

在 `client` 目录下创建 `.env` 文件（可选）：

```env
VITE_API_URL=http://localhost:3001
```

### 后端配置

在 `server` 目录下的 `.env` 文件：

```env
DEEPSEEK_API_KEY=sk-...       # 必填：DeepSeek API Key
DEEPSEEK_MODEL=deepseek-chat  # 可选：模型名称（默认 deepseek-chat）
PORT=3001                      # 可选：服务器端口（默认 3001）
```

## ⚠️ 注意事项

1. **API Key 安全**：
   - 不要将 `.env` 文件提交到 Git
   - 生产环境中使用环境变量管理工具
   
2. **API 费用**：
   - 使用 DeepSeek API 会产生费用
   - 建议在 DeepSeek 平台设置 API 使用限额
   
3. **网络连接**：
   - DeepSeek API 服务器位于海外，需要能够正常访问
   - 如果在中国大陆，可能需要使用代理或 VPN

## 🐛 常见问题

**Q: 生成失败怎么办？**
- 检查 DeepSeek API Key 是否正确
- 访问 `http://localhost:3001/api/validate` 验证 API Key
- 确认网络连接正常（DeepSeek API 可能需要科学上网）
- 查看后端控制台的错误信息

**Q: 如何验证 DeepSeek API Key？**
- 方法1：访问 `http://localhost:3001/api/validate` 端点
- 方法2：查看 `http://localhost:3001/api/health` 返回的 `hasApiKey` 状态

**Q: 前端无法连接到后端？**
- 确认后端服务器已启动
- 检查端口是否被占用
- 确认 CORS 配置正确

**Q: 生成的网站样式不正确？**
- 尝试更换不同的风格选项
- 在描述中更详细地说明设计需求

## 📄 许可证

MIT License

## 🙏 致谢

- DeepSeek 提供强大的 AI 模型和 API 服务
- React、Vite、Tailwind CSS 等优秀的开源项目

---

**提示**：这是一个演示项目，生成的网站代码可能需要手动调整以满足特定需求。

