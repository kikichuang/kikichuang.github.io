# 莊迺彙 · Naihui Chuang

[个人主页](https://kikichuang.github.io/)由 GitHub Pages 从 `main` 分支根目录发布。

- `index.html`：页面结构和资源引用
- `style.css`：响应式布局与主题
- `app.js`：简体中文、繁体中文、英文内容及页面交互
- `assets/`：主页使用的简历 PDF 和图片

本地可在仓库根目录运行 `python -m http.server 8000`，再打开 `http://localhost:8000/`。

新增或替换照片时，先缩放并压缩，只提交网页使用的版本。填写图片原始宽高，首屏以下的照片使用延迟加载。替换小程序码后检查能否扫码。修改 CSS 或 JS 后，同步更新 `index.html` 中对应的资源版本参数。
