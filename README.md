# 花房

花艺主题网站。用户可以按生日、纪念日和日常场合筛选花束，进入独立详情页查看价格、色系和包装，再加入共用购物袋。

## 访问方式

- 线上课程部署：[http://192.168.190.31/](http://192.168.190.31/)
- 公开源码：[GitHub 仓库](https://github.com/li-lin-ling/azhen-engineering-notes)
- 本地离线：解压源码 ZIP，用浏览器打开 `index.html`。每款花束的详情使用 `bouquet.html?id=产品编号`。

部署地址为 VMware Ubuntu NAT 虚拟机地址，不是公网地址。宿主机和虚拟机需要处于同一网络。

## 目录

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页、花束目录与定制花礼 |
| `bouquet.html` | 根据产品编号展示独立花束详情 |
| `assets/bouquets.js` | 花束名称、价格、色系和详情文字 |
| `assets/bouquet-detail.js` | 详情页渲染 |
| `assets/site.js` | 花束筛选、跨页面购物袋与订单预览 |
| `assets/motion.js` | GSAP 入场和交互动效 |
| `assets/vendor/gsap.min.js` | 本地 GSAP 浏览器发行版 |
| `assets/favicon.png` | 浏览器标签图标 |
| `assets/flowers/` | 花店和花束照片 |
| `assets/style.css` | 响应式页面与购物袋样式 |

## 技术与部署

网站由 HTML、CSS、原生 JavaScript、GSAP 与 Nginx 构成，不使用构建工具或在线资源依赖。

将 `index.html`、`bouquet.html` 和 `assets/` 放在 Nginx 站点的同一根目录。修改站点后，用 `sudo nginx -t` 检查配置，再执行 `sudo systemctl reload nginx`。

购物袋使用浏览器本地存储，只生成订单预览，不连接收款或订单后台。
