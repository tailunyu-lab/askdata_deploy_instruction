<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 重庆医保数据安全架构可视化系统

这是医保数据安全架构可视化系统，展示了数据安全访问流程。

## 部署到公网

此应用程序可以部署到多个平台，以下是部署指南：

### Vercel (推荐)

1. 安装Vercel CLI：`npm install -g vercel`
2. 登录Vercel：`vercel login`
3. 构建并部署：`vercel`

### Netlify

1. 安装Netlify CLI：`npm install -g netlify-cli`
2. 登录Netlify：`netlify login`
3. 初始化并部署：`netlify init` 和 `netlify deploy --prod`

### 手动部署

1. 构建应用：`npm run build`
2. 将 `dist` 目录下的文件部署到您的Web服务器

## 开发

**Prerequisites:** Node.js

1. 安装依赖：
   `npm install`
2. 启动开发服务器：
   `npm run dev`
3. 构建生产版本：
   `npm run build`
4. 预览生产版本：
   `npm run preview`