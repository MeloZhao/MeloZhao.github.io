# MeloZhao.github.io

ComplexScope 与 BreezeShell 官网，保留个人主页和博客。
纯静态，零依赖，写 Markdown 就能发文章。

## 技术栈

- **无框架、无构建工具链**：HTML + CSS + 原生 JS
- **构建脚本**：`build.py`，只用 Python 标准库（不需要 `pip install` 任何东西）
- **部署**：GitHub Pages，直接托管生成后的静态文件

## 目录结构

```
.
├── build.py                  # 静态站点生成器
├── posts/                    # 文章源文件（Markdown）
│   └── xxx.md
├── templates/                # software.html 为软件官网模板，personal.html 为个人主页模板
├── assets/
│   ├── css/style.css         # 全部样式（设计系统在文件顶部变量区）
│   ├── fonts/                # 自托管字体（Instrument Serif / JetBrains Mono）
│   ├── img/hero-dawn.jpg     # 首屏风景图（Unsplash，166 KB）
│   └── js/main.js            # 主题切换 / 入场动画 / TOC / 复制代码
├── blog/                     # ← 自动生成，勿手改
├── personal.html             # 原个人主页，随博客更新
├── index.html                # ← 自动生成
├── about.html                # ← 自动生成
├── feed.xml / sitemap.xml    # ← 自动生成
└── .nojekyll                 # 告诉 GitHub Pages 不要跑 Jekyll
```

## 写一篇新文章

1. 在 `posts/` 下新建文件，例如 `posts/my-new-post.md`；
2. 文件头写 front matter：

```markdown
---
title: 文章标题
date: 2026-11-02
tags: 科研随笔, GROMACS
summary: 一句话摘要，会显示在列表页和 RSS 里。
---

正文从这里开始，正常写 Markdown 就行。
```

3. 本地构建并预览：

```bash
python3 build.py --serve   # → http://127.0.0.1:4000
```

4. 提交推送：

```bash
git add -A && git commit -m "post: 文章标题" && git push
```

## 本地预览（不构建）

```bash
python3 -m http.server 4000
```

## 设计说明

配色、圆角、模糊半径、字体栈全部集中在 `assets/css/style.css` 顶部的
`:root` 变量区，改一处全站生效。

| 变量 | 作用 |
| --- | --- |
| `--accent` / `--accent-2` / `--accent-3` | 主题渐变的三个色标 |
| `--glass` | 玻璃面板底色（浅色模式是白色低透明度） |
| `--glass-blur` | `backdrop-filter` 模糊半径 |
| `--glass-sheen` | 玻璃内层高光，决定"液态"感 |
| `--radius` / `--radius-lg` | 圆角尺度 |
| `--page` / `--page-grad` | 页面底色 |

主题跟随系统，右上角可手动切换，选择会记在 `localStorage`。

### 字体

只自托管两个拉丁字体，合计约 85 KB，不依赖任何 CDN：

| 用途 | 字体 |
| --- | --- |
| 站名、区块序号 | Instrument Serif（衬线，带斜体） |
| 日期、标签、代码、小标题 | JetBrains Mono |

中文走系统字体（苹方 / 微软雅黑）。中文网络字体动辄几 MB，收益不抵成本，
所以正文的"性格"靠排版和间距来做，不靠换字体。

### 去 AI 味的几条自我约束

这套设计刻意避开了模板化生成页面的典型特征：

- 不用紫蓝渐变、不用渐变文字、不用渐变按钮
- 不用彩色光斑背景，背景只有极淡的单色晕染
- 不用装饰性 3D 球 / 玻璃球 / 图标方块
- 强调色只出现在极少数位置，正文几乎纯墨色
- 信息用「行」组织（细线分隔的列表），而不是一堆等大卡片
- 圆角统一收小，阴影几乎取消，靠细边框分层

### 首屏与动效

首屏是一张云海日出（Unsplash），左侧压一层同色雾让黑字可读，
右侧留出照片本身。三层动效叠在一起：

| 效果 | 实现 | 时长 |
| --- | --- | --- |
| 载入淡入 | `opacity` 关键帧 | 1.4s |
| 缓慢推近 | `transform: scale()` 关键帧 | 54s 循环 |
| 滚动视差 | `translate` 属性 + rAF 节流 | 跟随滚动 |

推近用 `transform`、视差用 `translate`，两个属性互不覆盖，才能同时生效。
`prefers-reduced-motion` 下全部关闭。

换图只需替换 `assets/img/hero-dawn.jpg`，保持 3:2 左右、1800px 宽即可。

### 玻璃质感的四个要素

1. `backdrop-filter: blur() saturate()` —— 背景取色
2. 1px 半透明描边 + `inset 0 1px 0` 顶部高光 —— 边缘反光
3. `--glass-sheen` 斜向渐变 —— 内层高光
4. 低饱和多色背景（`.aurora`）—— 让模糊有东西可取

去掉任意一条，玻璃就会退化成"白色卡片"。

## 部署

GitHub Pages → Settings → Pages → Source 选 `Deploy from a branch`，
分支 `main`，目录 `/ (root)`。

`.nojekyll` 已包含，不用担心下划线目录被吞。

`build.py` 生成的所有页面都已提交到仓库，所以**不需要**在 CI 里构建也能访问。
改完文章记得本地跑一次 `python3 build.py` 再提交。

## 水墨版更新

首页、博客列表、文章和关于页通过 `build.py` 生成。首页的两个阅读项目各自独立，路径为 `maoxuan/` 和 `reading-tree/`。修改文章后运行 `python3 build.py` 即可更新首页、归档、站内搜索、订阅源和站点地图。搜索可用 ⌘K 或 Ctrl+K 打开。页面的主题选择保存在本机。

新版使用 `assets/img/ink.jpg`、`assets/img/books.jpg` 和 `reading-tree/art/hero.jpg`。上文的玻璃材质和首屏动效说明适用于旧版。

## 软件更新

在 downloads/ 中放入公开的 Windows x64 安装包，在 templates/software.html 同步版本、下载链接和包大小。运行 python build.py 生成首页。样式、脚本和示例图在 assets/software/。
