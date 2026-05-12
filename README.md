# AI Session Manager

管理 ChatGPT、Claude、Gemini 等 AI 网站会话的 Chrome/Edge 浏览器插件。

## 功能

- **会话管理**: 自动提取 AI 网站的会话历史，统一管理
- **导航栏**: 页面右侧浮动小圆点导航，鼠标悬停预览，点击跳转
- **分类管理**: 手动创建分类和标签，整理会话
- **搜索**: 按 Ctrl+K (Cmd+K) 快速搜索会话标题和内容
- **本地存储**: 所有数据存储在本地，不经过云端

## 安装

### Chrome
1. 打开 `chrome://extensions/`
2. 开启"开发者模式"(右上角开关)
3. 点击"加载已解压的扩展程序"
4. 选择本项目所在目录

### Edge
1. 打开 `edge://extensions/`
2. 开启"开发人员模式"
3. 点击"加载解压缩的扩展"
4. 选择本项目所在目录

## 开发

### 项目结构

```
├── manifest.json              # Manifest V3 配置
├── background.js              # Service Worker 入口
├── background/
│   └── storage.js             # 数据存储模块
├── content-scripts/
│   ├── init.js                # 内容脚本初始化
│   ├── extractors/
│   │   ├── chatgpt.js         # ChatGPT 会话提取器
│   │   ├── claude.js          # Claude 会话提取器
│   │   └── gemini.js          # Gemini 会话提取器
│   ├── ui/
│   │   ├── navbar.js          # 导航栏组件
│   │   └── search.js          # 搜索模块
│   └── styles/
│       └── main.css           # 内容脚本样式
├── popup/
│   ├── popup.html             # 弹出窗口
│   ├── popup.css
│   └── popup.js
├── icons/                     # 图标目录
└── tests/                     # 测试目录
```

### 技术栈
- Manifest V3
- Chrome Storage API
- DOM API (MutationObserver)
- 原生 CSS

### 消息通信

Content Script ↔ Background 通过 `chrome.runtime.sendMessage` 通信：

| 消息类型 | 方向 | 说明 |
|---------|------|------|
| SAVE_SESSION | CS → BG | 保存会话 |
| DELETE_SESSION | CS → BG | 删除会话 |
| GET_SESSIONS | Popup → BG | 获取所有会话 |
| GET_CATEGORIES | Popup → BG | 获取所有分类 |
| CREATE_CATEGORY | Popup → BG | 创建分类 |
| SEARCH_SESSIONS | Popup → BG | 搜索会话 |
| GET_STATS | Popup → BG | 获取统计数据 |

## 发布

1. 更新 `manifest.json` 中的版本号
2. 压缩项目目录为 ZIP
3. 上传至 Chrome Web Store 开发者控制台

## 许可

MIT
