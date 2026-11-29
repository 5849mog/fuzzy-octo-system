# Pocket Inspector

为 iPad 和手机设计的网页调试工作台。真实调试内核使用 [Eruda 3.4.3](https://github.com/liriliri/eruda)（MIT），已随仓库提供，无需运行时 CDN 或构建工具。`eruda.min.js` 来源于 [cdnjs 的 3.4.3 发布文件](https://github.com/cdnjs/cdnjs/tree/master/ajax/libs/eruda/3.4.3)。

## 使用

将仓库作为静态站点部署（GitHub Pages 可直接使用 `main` 根目录）。打开工作台后可进入可交互演示，或复制页面中的接入代码到自己的网站。把脚本放在 `<head>` 较前位置，可以捕获初始化后的日志与请求；加载前已经发生的事件无法完整恢复。

```html
<script src="https://5849mog.github.io/fuzzy-octo-system/embed.js"></script>
```

载入后工具会立即打开，收起后可通过 Eruda 悬浮按钮再次打开。控制台可以执行当前页面 JavaScript，请仅在受信任的设备和页面使用；调试完毕应从生产页面移除脚本。网站的 CSP、网络、浏览器策略或 JavaScript 书签限制可能阻止加载或执行。网站框架、跨域 iframe、被遮挡的请求和受浏览器限制的数据不一定可检查。该工具没有浏览器原生开发者工具的全部能力，尤其不提供断点单步调试。它不能从一个普通网页读取任意第三方页面的 DOM、控制台或请求，也无法绕过同源策略。

## 本地运行

```sh
python3 -m http.server 8000
```

访问 `http://localhost:8000/`。无需安装依赖。部署在其他路径时，工作台自动生成相应的接入 URL；也可以手动修改书签脚本。
