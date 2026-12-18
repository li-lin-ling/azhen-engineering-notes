# 花房

花艺主题网站。目录支持按生日、纪念日和日常场合筛选，点击花束的照片或名称即可打开详情。目录和详情页共用购物袋，支持调整数量、填写卡片留言和预览订单。

## 本地打开

解压源码后，用现代浏览器打开 `index.html`。页面和图片可以离线加载。购物袋数量会保存在当前浏览器中。订单预览在本地生成。

## 技术与目录

页面使用 HTML、CSS 和原生 JavaScript。首屏、花束筛选和购物袋使用本地 GSAP 3.15.1 实现动效，系统开启减少动态效果时自动跳过动效。Linux 部署使用 Nginx。

| 路径 | 内容 |
| --- | --- |
| `index.html` | 首页、花束目录和定制花礼 |
| `bouquet.html` | 花束详情，通过 `?id=...` 打开指定花束 |
| `assets/style.css` | 页面、响应式布局和购物袋样式 |
| `assets/site.js` | 场合筛选、购物袋及订单预览 |
| `assets/bouquets.js`、`assets/bouquet-detail.js` | 花束资料及详情展示 |
| `assets/motion.js` | GSAP 动效与减少动态效果适配 |
| `assets/vendor/gsap.min.js` | GSAP 浏览器发行版，见 [GSAP Standard License](https://gsap.com/standard-license/) |
| `assets/flowers/` | 花束照片，原图由作品作者提供 |
| `assets/favicon.png` | 花房浏览器图标 |

## Linux 部署

1. 在 Linux 上安装并启动 Nginx。
2. 将 `index.html`、`bouquet.html` 和整个 `assets/` 放到同一个目录，例如 `/var/www/azhen`。
3. 将 Nginx 站点的 `root` 指向该目录，`index` 设置为 `index.html`。
4. 执行 `sudo nginx -t` 检查配置，再执行 `sudo systemctl reload nginx`。
5. 用浏览器打开服务器地址，点击一款花束，检查详情和购物袋。
