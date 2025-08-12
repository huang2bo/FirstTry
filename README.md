# 图片字幕生成器

一个基于Web的图片字幕生成工具，可以将文字添加到图片上，支持多行字幕和切割效果。

## 功能特性

- 🖼️ 图片上传和预览
- 📝 多行字幕支持
- 🎨 自定义字幕样式（字体、大小、颜色、描边）
- ✂️ 图片切割效果：从原图底部切割图片条带作为字幕背景
- 📤 生成并下载带字幕的图片
- 📱 响应式设计，支持移动设备

## 技术栈

- **前端**: HTML5, CSS3, JavaScript (纯Web技术)
- **后端**: Node.js (用于本地开发服务器)
- **图片处理**: HTML5 Canvas API

## 使用方法

1. 克隆仓库或下载项目文件
2. 启动本地服务器：
   ```bash
   node server.js
   ```
3. 在浏览器中打开 http://localhost:3000
4. 上传图片并设置字幕样式
5. 输入字幕内容（支持多行）
6. 预览并下载生成的图片

## 项目结构

```
Picture subtitles/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 主要逻辑
├── server.js           # Node.js开发服务器
├── 404.html            # 404错误页面
├── start_server.bat    # Windows启动脚本
└── README.md           # 项目说明
```

## 字幕效果说明

- **切割效果**: 从原图底部切割出与文字等高的图片条带
- **半透明阴影**: 在切割的图片上添加30%透明度的黑色遮罩
- **文字描边**: 支持自定义文字描边颜色和粗细

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 开源协议

MIT License

## 作者

huang2bo

## 仓库地址

https://github.com/huang2bo/FirstTry.git