# AGENTS.md

本文件面向 AI 编码助手，用于快速了解 `uxd-blog` 项目的结构、约定与开发方式。

## 项目概述

`uxd-blog` 是一个基于 React + Vite 构建的静态网页 UI/UX 学习站点，中文名为“网页 UXD 笔记”。

> 通过编辑动态、可互动文章案例、组件概念速查表来整合对于网页 UI/UX 的调研。

- **定位**：从历史溯源出发，梳理信息存储、计算机演化、互联网与浏览器发展等关键线索，拆解网页 UI/UX 中常见概念、组件与设计决策背后的演化逻辑。
- **语言**：站点内容、README 与源码注释均以简体中文为主。
- **仓库**：
  - 局域网 Gitea（origin）：`https://git.home.xqher.cn/xqh/uxd-blog.git`
  - GitHub（upstream）：`https://github.com/wzj042/uxd-blog.git`

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 框架 | React 18（函数组件 + JSX） |
| 路由 | react-router-dom v7（BrowserRouter） |
| 构建工具 | Vite 5 |
| 插件 | @vitejs/plugin-react |
| 包管理器 | npm |
| 运行时 | 浏览器（客户端渲染，SPA） |
| 类型提示 | 仅安装 `@types/react` / `@types/react-dom`，项目未启用 TypeScript |

项目使用 ES Module（`"type": "module"`），源码扩展名为 `.jsx`。

## 目录结构

```
uxd-blog/
├── index.html              # 入口 HTML，Vite 会注入构建后的资源
├── package.json
├── vite.config.js          # Vite 配置：仅加载 @vitejs/plugin-react
├── README.md
├── src/
│   ├── main.jsx            # 应用根入口：挂载 React、配置路由
│   ├── App.jsx             # 首页：站点介绍与文章列表
│   ├── Dynamics.jsx        # “动态”页面
│   ├── App.css             # App/Dynamics 的样式补充
│   ├── index.css           # 全局排版与打印样式
│   └── posts/
│       ├── index.js        # 文章元数据（slug、title、date、summary）
│       ├── Post.css        # 文章页与列表的公共样式
│       └── WebHistory.jsx  # 首篇文章《互联网、浏览器与网页的历史》
└── dist/                   # Vite 生产构建输出（已被 .gitignore 忽略）
```

## 应用架构

- 这是一个**单页应用（SPA）**，采用客户端渲染。
- 路由在 `src/main.jsx` 中通过 `react-router-dom` 的 `BrowserRouter` + `Routes` 声明：
  - `/` → 首页 `App`
  - `/dynamics` → 动态页 `Dynamics`
  - `/posts/web-history` → 文章页 `WebHistory`
- 文章本身是一个个独立的 React 组件（目前仅有一篇示例），放在 `src/posts/` 下。
- 文章列表数据来自 `src/posts/index.js` 中的 `posts` 数组；添加新文章时需要同时：
  1. 在 `src/posts/` 下新建 JSX 组件。
  2. 在 `src/main.jsx` 中新增对应 `<Route>`。
  3. 在 `src/posts/index.js` 的 `posts` 数组中补充元数据。

## 开发与构建命令

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 生产构建（输出到 dist/）
npm run build

# 预览生产构建
npm run preview
```

构建产物为纯静态文件（HTML / JS / CSS），可直接部署到任何静态站点托管服务。

## 测试

- 当前项目**没有配置测试框架**（无 Jest、Vitest、Cypress、Playwright 等）。
- 验证方式以手动浏览为主：
  - `npm run dev` 后访问首页、动态页、文章页，确认路由与渲染正常。
  - `npm run build` 确认生产构建无错误。
  - `npm run preview` 检查构建产物。

## 代码风格与约定

- **组件**：使用函数组件，文件名为 PascalCase（如 `WebHistory.jsx`）。
- **路由/页面**：每个路由对应一个组件，组件名尽量与路由slug或页面语义一致。
- **样式**：
  - 全局基础样式写在 `src/index.css`。
  - 页面级补充样式写在 `src/App.css`。
  - 文章与文章列表的公共样式写在 `src/posts/Post.css`。
  - 不强制使用 CSS Modules 或 CSS-in-JS，当前以普通 CSS 文件为主。
  - 设计语言偏向“尽量保持浏览器默认”，不过度重置，以可读性优先。
- **语义化**：HTML 使用 `<article>`、`<header>`、`<nav>`、`<section>`、`<time>` 等语义标签。
- **暗色/亮色**：通过 CSS `color-scheme: light dark` 与 `<meta name="color-scheme" content="light dark" />` 支持系统主题。
- **打印**：`index.css` 中包含 `@media print` 规则，打印时取消最大宽度限制。
- **内容语言**：所有面向用户的中文内容使用简体中文；源码中的注释、变量名等可中英混用，但应保持清晰。

## 添加新文章的标准步骤

1. 在 `src/posts/` 下创建新的 JSX 组件，例如 `MyPost.jsx`。
2. 组件结构参考 `WebHistory.jsx`：使用 `<article className="post">`，包含 `<header>`、`<nav>` 返回首页链接，以及若干 `<section>`。
3. 在 `src/main.jsx` 中导入并注册路由：
   ```jsx
   import MyPost from './posts/MyPost.jsx'
   // ...
   <Route path="/posts/my-post" element={<MyPost />} />
   ```
4. 在 `src/posts/index.js` 的 `posts` 数组中添加元数据：
   ```js
   {
     slug: 'my-post',
     title: '文章标题',
     date: '2026-07-18',
     summary: '文章摘要。',
   }
   ```
5. 运行 `npm run build` 验证无报错。

## 部署

- 生产构建产物位于 `dist/` 目录。
- 部署方式：将 `dist/` 中的内容上传到任意静态托管服务（如 GitHub Pages、Cloudflare Pages、Nginx 等）。
- 由于使用 `BrowserRouter`，若部署到非根路径或需要刷新时仍能命中 `index.html`，请确保服务器/托管平台已配置 fallback 到 `index.html`。

## 安全与维护注意事项

- 站点为纯前端静态展示，**无后端接口、无用户认证、无数据持久化**。
- 不要在此项目中存储密钥、Token 或任何敏感信息；源码会进入 Git 仓库。
- 依赖版本较固定，升级 React、Vite 或 react-router-dom 前请先本地验证构建与路由行为。
- 文章中的外部链接或引用资源建议使用 HTTPS，避免混合内容警告。

## 已知限制

- 无自动化测试，回归验证依赖手动浏览与构建检查。
- 文章数量较少，当前路由与文章列表是手动维护的；若文章增多，可考虑基于 `posts` 数组自动生成路由。
