# 网页图片链接提取与批量下载应用

一个响应式Web应用，支持用户输入网页URL，自动提取该页面中的所有图片链接，并提供批量下载功能。

## 🚀 功能特性

- 🔗 **URL输入与内容抓取**: 提供直观的URL输入界面，后端自动抓取页面内容
- 🖼️ **图片链接提取**: 从HTML内容中解析所有图片资源链接，支持常见图片格式
- 📦 **批量下载功能**: 前端展示提取到的图片预览和选择界面，服务端打包下载
- 📱 **响应式设计**: 适配移动端与桌面端，提供良好的用户体验
- 🛡️ **安全合规**: 实施robots.txt合规性检查和请求频率限制

## 🛠️ 技术架构

### 前端技术栈
- Vue 3 - 渐进式JavaScript框架
- Tailwind CSS - 实用优先的CSS框架
- Axios - HTTP客户端
- Vite - 构建工具

### 后端技术栈
- Node.js - JavaScript运行时
- Express - Web应用框架
- Cheerio - 服务端HTML解析
- JSZip - 文件打包库

## 📁 项目结构

```
~/Desktop/project-root/
├── client/          # 前端应用
│   ├── src/
│   │   ├── components/  # Vue组件
│   │   ├── utils/       # 工具函数
│   │   └── assets/      # 静态资源
│   ├── public/
│   └── package.json
├── server/          # 后端服务
│   ├── src/
│   │   ├── controllers/ # 控制器
│   │   ├── middleware/  # 中间件
│   │   ├── utils/       # 工具函数
│   │   └── config/      # 配置文件
│   └── package.json
└── README.md        # 项目说明文档
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装步骤

1. **克隆项目**
```bash
cd ~/Desktop/project-root
```

2. **安装后端依赖**
```bash
cd server
npm install
```

3. **安装前端依赖**
```bash
cd ../client
npm install
```

4. **启动开发服务器**

后端开发服务器：
```bash
cd server
node src/app.js
```

前端开发服务器：
```bash
cd client
npm run dev
```

5. **访问应用**
- 前端: http://localhost:5173
- 后端API: http://localhost:3001

## 📖 使用说明

1. 在输入框中输入要提取图片的网页URL
2. 点击"提取图片"按钮，系统会自动抓取页面内容
3. 查看提取到的图片预览，选择需要下载的图片
4. 点击"批量下载"按钮，系统会打包并下载选中的图片

## ⚠️ 注意事项

- 请确保输入的URL是有效的网页地址
- 某些网站可能有反爬虫机制，可能影响图片提取
- 下载大量图片时请耐心等待
- 请遵守目标网站的robots.txt规则

## 📄 许可证

MIT License
