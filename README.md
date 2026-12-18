# 工程实践手记

「工程实践手记」是阿真的个人课程作品集，收录嵌入式、物联网与数据分析的项目案例和调试记录。

## 本地打开

解压源码并打开 `index.html` 即可使用。项目筛选、详情展开和站内导航可离线运行。运行时只需要现代浏览器。

## 技术与目录

使用 HTML、CSS 与原生 JavaScript。Linux 部署时由 Nginx 提供静态文件。

| 路径 | 用途 |
| --- | --- |
| `index.html` | 个人简介、项目、实践手记和关于我 |
| `assets/style.css` | 版面、响应式和组件样式 |
| `assets/site.js` | 项目筛选和计数 |
| `assets/circuit.webp` | 首屏电路照片 |
| `assets/favicon.png` | 浏览器标签页图标 |

## Linux 部署

1. 在 Linux 上安装并启动 Nginx。
2. 将 `index.html` 与整个 `assets/` 放入同一个 Web 根目录，例如 `/var/www/azhen`。
3. 将 Nginx 站点的 `root` 指向该目录，`index` 设置为 `index.html`。
4. 运行 `sudo nginx -t` 并在检查通过后运行 `sudo systemctl reload nginx`。
5. 在浏览器中打开服务器地址。首页加载后检查分类筛选和项目详情。

## 图片来源

首屏电路照片来自 Unsplash，已转换为 WebP。项目示意图由 HTML 和 CSS 绘制。[照片原图](https://images.unsplash.com/photo-1518770660439-4636190af475) · [Unsplash License](https://unsplash.com/license)
