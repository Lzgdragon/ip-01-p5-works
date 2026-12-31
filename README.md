# 作业一 · p5.js 生成视觉作品

> 用代码作画，探索网格、几何与时间的秩序。

## 在线访问

- **作品导航页**：https://lzgdragon.github.io/ip-01-p5-works/
- **01 · ORDRE 秩序构成（静态）**：https://lzgdragon.github.io/ip-01-p5-works/static.html
- **02 · 动态几何构成（动态）**：https://lzgdragon.github.io/ip-01-p5-works/dynamic.html

## 作品说明

### 01 · ORDRE 秩序构成（静态）
以 12×18 瑞士极简网格为骨架，用圆、矩形与线条构成静止视觉海报；左侧深色竖带承载标题，底部编号条收束画面，使用 `noLoop()` 静态渲染。

### 02 · 动态几何构成（动态）
延续网格语言，为同心圆、横条与竖线设置不同延迟，使用 `lerp()` 插值与 easeOut 缓动逐帧生长，以 30 FPS 展开、约 260 帧后自动定格。

## 技术框架
原生 HTML / CSS / JavaScript + p5.js 2.3.2 + p5.sound（均已本地打包，无需联网即可运行）。

## 目录结构
```
.
├── index.html      # 作品导航页
├── static.html     # 静态作品直达入口
├── dynamic.html    # 动态作品直达入口
├── 静态/            # ORDRE 秩序构成（index.html / sketch.js / style.css / p5.js）
└── 动态/            # 动态几何构成（index.html / sketch.js / style.css / p5.js）
```

## 运行方法
点击上方在线链接即可；或本地用浏览器打开 `静态/index.html`、`动态/index.html`，也可执行 `python -m http.server 8080` 后访问。
