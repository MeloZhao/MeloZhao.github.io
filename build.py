#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Melo Zhao — 静态博客生成器
无第三方依赖，只用标准库。

用法:
    python3 build.py          # 构建整站
    python3 build.py --serve  # 构建并本地预览 (http://127.0.0.1:4000)

写作方式:
    在 posts/ 下新建 xxx.md，文件头写 front matter:

        ---
        title: 文章标题
        date: 2026-10-07
        tags: 科研随笔, GROMACS
        summary: 一句话摘要，会出现在列表页。
        ---

    正文用 Markdown 写，保存后重新 build 即可。
"""

import html
import os
import re
import shutil
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
POSTS_DIR = ROOT / "posts"
BLOG_DIR = ROOT / "blog"

# ---------------------------------------------------------------- site config
SITE = {
    "name": "Melo Zhao",
    "name_cn": "赵某人",
    "role": "写代码的人",
    "url": "https://melozhao.github.io",
    "desc": "写代码 · 做计算 · 把重复劳动自动化",
    "github": "https://github.com/MeloZhao",
    "email": "melozhao@example.com",
    "start_year": 2026,
}

NAV = [
    ("index.html", "首页"),
    ("index.html#projects", "项目"),
    ("blog/index.html", "博客"),
    ("about.html", "关于"),
]

FAVICON = "assets/img/mark.svg"

# ---------------------------------------------------------------- tiny markdown


def esc(s: str) -> str:
    return html.escape(s, quote=False)


def inline(text: str) -> str:
    """行内标记：code / 图片 / 链接 / 粗体 / 斜体"""
    stash = []

    def keep(fragment):
        stash.append(fragment)
        return "\x00%d\x00" % (len(stash) - 1)

    # 行内代码优先，避免内部被当作标记
    text = re.sub(r"`([^`]+)`", lambda m: keep("<code>%s</code>" % esc(m.group(1))), text)
    # 图片
    text = re.sub(
        r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"([^\"]*)\")?\)",
        lambda m: keep(
            '<img src="%s" alt="%s"%s loading="lazy">'
            % (
                esc(m.group(2)),
                esc(m.group(1)),
                ' title="%s"' % esc(m.group(3)) if m.group(3) else "",
            )
        ),
        text,
    )
    # 链接
    text = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)(?:\s+\"([^\"]*)\")?\)",
        lambda m: keep(
            '<a href="%s"%s>%s</a>'
            % (
                esc(m.group(2)),
                ' title="%s"' % esc(m.group(3)) if m.group(3) else "",
                m.group(1),
            )
        ),
        text,
    )
    # 转义其余部分
    text = esc(text)
    # 粗体 / 斜体 / 删除线
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"~~([^~]+)~~", r"<del>\1</del>", text)
    # 恢复
    for i, frag in enumerate(stash):
        text = text.replace("\x00%d\x00" % i, frag)
    return text


def slugify_heading(text: str, used: dict) -> str:
    plain = re.sub(r"<[^>]+>", "", text)
    plain = re.sub(r"[`*_~]", "", plain)
    base = "h-" + re.sub(r"[^\w\u4e00-\u9fa5]+", "-", plain.strip()).strip("-").lower()
    if not base or base == "h-":
        base = "section"
    n = used.get(base, 0)
    used[base] = n + 1
    return base if n == 0 else "%s-%d" % (base, n)


def render_md(md: str):
    """返回 (html, toc[list of (level, id, text)])"""
    lines = md.replace("\r\n", "\n").split("\n")
    out = []
    toc = []
    used = {}
    i = 0
    n = len(lines)

    para = []

    def flush_para():
        if para:
            out.append("<p>%s</p>" % inline(" ".join(para).strip()))
            para.clear()

    while i < n:
        line = lines[i]
        stripped = line.strip()

        # 代码块
        if stripped.startswith("```"):
            flush_para()
            lang = stripped[3:].strip() or "text"
            i += 1
            buf = []
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            code = esc("\n".join(buf))
            out.append(
                '<div class="codeblock"><div class="codeblock-top">'
                '<span>%s</span><button class="copy-btn" type="button">COPY</button>'
                '</div><pre><code>%s</code></pre></div>' % (esc(lang), code)
            )
            continue

        # 空行
        if not stripped:
            flush_para()
            i += 1
            continue

        # 分隔线
        if re.fullmatch(r"(-{3,}|\*{3,}|_{3,})", stripped):
            flush_para()
            out.append("<hr>")
            i += 1
            continue

        # 标题
        m = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if m:
            flush_para()
            level = len(m.group(1))
            text = m.group(2).strip()
            hid = slugify_heading(text, used)
            toc.append((level, hid, re.sub(r"<[^>]+>", "", inline(text))))
            out.append(
                '<h%d id="%s">%s</h%d>' % (level, hid, inline(text), level)
            )
            i += 1
            continue

        # 引用
        if stripped.startswith(">"):
            flush_para()
            buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip()[1:].strip())
                i += 1
            inner = " ".join(buf)
            out.append("<blockquote><p>%s</p></blockquote>" % inline(inner))
            continue

        # 表格
        if stripped.startswith("|") and i + 1 < n and re.match(
            r"^\|[\s:\-|]+\|$", lines[i + 1].strip()
        ):
            flush_para()
            head = [c.strip() for c in stripped.strip("|").split("|")]
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            thead = "".join("<th>%s</th>" % inline(c) for c in head)
            tbody = "".join(
                "<tr>%s</tr>" % "".join("<td>%s</td>" % inline(c) for c in r) for r in rows
            )
            out.append(
                '<div class="table-wrap"><table><thead><tr>%s</tr></thead>'
                "<tbody>%s</tbody></table></div>" % (thead, tbody)
            )
            continue

        # 列表
        if re.match(r"^([-*+]|\d+\.)\s+", stripped):
            flush_para()
            ordered = bool(re.match(r"^\d+\.\s+", stripped))
            items = []
            while i < n:
                cur = lines[i].strip()
                mm = re.match(r"^([-*+]|\d+\.)\s+(.*)$", cur)
                if mm:
                    items.append([mm.group(2)])
                    i += 1
                elif cur and lines[i].startswith(("  ", "\t")) and items:
                    items[-1].append(cur)
                    i += 1
                else:
                    break
            tag = "ol" if ordered else "ul"
            body = "".join(
                "<li>%s</li>" % inline(" ".join(parts).strip()) for parts in items
            )
            out.append("<%s>%s</%s>" % (tag, body, tag))
            continue

        # 原始 HTML 块（以 < 开头且不是行内标签）
        if re.match(r"^<[a-zA-Z!/]", stripped):
            flush_para()
            buf = []
            while i < n and lines[i].strip():
                buf.append(lines[i])
                i += 1
            out.append("\n".join(buf))
            continue

        para.append(stripped)
        i += 1

    flush_para()
    return "\n".join(out), toc


# ---------------------------------------------------------------- posts


def parse_front_matter(raw: str):
    meta, body = {}, raw
    if raw.startswith("---"):
        parts = raw.split("---", 2)
        if len(parts) >= 3:
            block, body = parts[1], parts[2]
            for line in block.strip().split("\n"):
                if ":" not in line:
                    continue
                k, v = line.split(":", 1)
                k, v = k.strip(), v.strip()
                if k == "tags":
                    meta[k] = [t.strip() for t in re.split(r"[,，]", v) if t.strip()]
                else:
                    meta[k] = v.strip('"').strip("'")
    return meta, body.strip()


def reading_time(text: str) -> int:
    cn = len(re.findall(r"[\u4e00-\u9fa5]", text))
    en = len(re.findall(r"[A-Za-z]+", text))
    return max(1, round(cn / 380 + en / 210))


def load_posts():
    posts = []
    if not POSTS_DIR.exists():
        return posts
    for f in sorted(POSTS_DIR.glob("*.md")):
        meta, body = parse_front_matter(f.read_text(encoding="utf-8"))
        content, toc = render_md(body)
        date_str = meta.get("date", "1970-01-01")
        try:
            dt = datetime.strptime(date_str, "%Y-%m-%d")
        except ValueError:
            dt = datetime(1970, 1, 1)
        posts.append(
            {
                "slug": f.stem,
                "title": meta.get("title", f.stem),
                "date": dt,
                "date_str": dt.strftime("%Y.%m.%d"),
                "date_iso": dt.strftime("%Y-%m-%d"),
                "tags": meta.get("tags", []),
                "summary": meta.get("summary", ""),
                "minutes": reading_time(body),
                "content": content,
                "toc": [(lv, hid, tx) for lv, hid, tx in toc if 2 <= lv <= 3],
            }
        )
    posts.sort(key=lambda p: p["date"], reverse=True)
    return posts


# ---------------------------------------------------------------- layout


def nav_html(prefix: str, active: str):
    items = []
    for href, label in NAV:
        cls = ' aria-current="page" class="is-active"' if href == active else ""
        items.append('<a href="%s%s"%s>%s</a>' % (prefix, href, cls, label))
    return """
<header class="nav-shell">
  <nav class="nav" aria-label="主导航">
    <a class="brand" href="%sindex.html">
      <svg aria-hidden="true" class="brand-mark" viewBox="0 0 52 36"><path fill="currentColor" d="M1 31 19 4l9 14 7-11 16 24H38L30 19l-8 12H11l10-15-2-3L7 31z"/><circle cx="43" cy="6" r="4" fill="#cf4933"/></svg>
      <span>%s</span>
    </a>
    <div class="nav-links">%s</div>
    <div class="utility">
    <button type="button" class="open-search" aria-label="搜索站内内容" aria-keyshortcuts="Control+k Meta+k"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="7.3"/><path d="M16 16l5 5"/></svg></button>
    <button class="theme-toggle" type="button" aria-label="切换主题">
      <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
      </svg>
      <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
      </svg>
    </button></div>
  </nav>
</header>""" % (prefix, SITE["name"], "".join(items))


def page_shell(title, desc, body, prefix, active, extra_head=""):
    full_title = title if title == SITE["name"] else "%s — %s" % (title, SITE["name"])
    return """<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>%s</title>
<meta name="description" content="%s">
<meta name="theme-color" content="#faf7ef">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta property="og:type" content="website">
<link rel="icon" href="%s">
<script>try{const t=localStorage.getItem('melo-theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="stylesheet" href="%sassets/css/style.css?v=ink2">
%s
</head>
<body>

%s
%s
<footer class="footer">
  <div class="wrap footer-inner">
    <span class="footer-copy">© %d %s</span>
    <div class="social-row">
      <a href="%s" target="_blank" rel="noopener" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.4.4-.6.9-.6 1.5V21"/></svg>
      </a>
      <a href="%sfeed.xml" aria-label="RSS 订阅">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none"/></svg>
      </a>
    </div>
  </div>
</footer>
<dialog id="search" aria-label="搜索文章和项目">
  <form method="dialog"><input type="search" aria-label="搜索文章和项目" placeholder="搜索文章和项目" autocomplete="off"><button>关闭</button></form>
  <div id="hits">%s</div>
  <p hidden>没有找到匹配的内容</p>
</dialog>
<script src="%sassets/js/main.js?v=ink2" defer></script>
</body>
</html>
""" % (
        full_title,
        desc,
        full_title,
        desc,
        prefix + FAVICON,
        prefix,
        extra_head,
        nav_html(prefix, active),
        body,
        SITE["start_year"],
        SITE["name"],
        SITE["github"],
        prefix,
        search_items(prefix),
        prefix,
    )


def search_items(prefix):
    pages=[('reading-tree/', '牛津树乐园', '英语 分级阅读 Oxford Reading Tree'),
           ('maoxuan/', '毛泽东选集', '毛选 墨读 电子书'),
           ('about.html', '关于 Melo Zhao', 'GitHub')]
    pages += [('blog/'+p['slug']+'.html', p['title'], ' '.join(p['tags'])) for p in load_posts()]
    return ''.join(f'<a href="{prefix}{link}">{esc(title)}<small>{esc(tags)}</small></a>' for link,title,tags in pages)


def post_row(p, prefix=""):
    tag = p["tags"][0] if p["tags"] else ""
    return """<a class="row" href="%sblog/%s.html" data-tags="%s">
  <span class="row-main">
    <span class="row-title">%s</span>
    <span class="row-sub">%s</span>
  </span>
  <span class="row-side">
    <span class="row-tag">%s</span>
    <time class="row-date" datetime="%s">%s</time>

  </span>
</a>""" % (
        prefix,
        p["slug"],
        esc("|".join(p["tags"])),
        esc(p["title"]),
        esc(p["summary"]),
        esc(tag),
        p["date_iso"],
        p["date_str"],
    )


# ---------------------------------------------------------------- pages


def build_index(posts):
    rows = "".join(post_row(p) for p in posts[:4])
    body = """
<main class="front">
  <div class="vista">
    <div class="wrap intro">
      <h1>Melo <i>Zhao</i><span class="seal" aria-hidden="true">赵</span></h1>
      <p>写代码，做计算。这里放文章和做过的工具。</p>
      <div class="contacts">
       <a href="https://github.com/MeloZhao" target="_blank" rel="noopener">
         <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.06c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.2.92.1-.71.38-1.2.69-1.47-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.18 1.14-2.95-.12-.28-.5-1.4.1-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.11-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.44.4.34.75 1 .75 2.02v3.03c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/></svg>
         GitHub</a>
       <a href="feed.xml"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="19" r="1.3" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg>RSS 订阅</a>
      </div>
    </div>
  </div>
  <div class="wrap">
    <section id="projects">
     <h2>个人项目 <em>Projects</em></h2>
     <div class="projects">
       <a href="maoxuan/" class="work ink">
         <span class="work-title">毛泽东选集</span><span>在线阅读 · 沉浸模式</span>
       </a>
       <a href="reading-tree/" class="work tree">
         <span class="work-title">牛津树乐园</span><span>英语绘本 · L1–L9 分级阅读</span>
       </a>
     </div>
    </section>
    <section class="writing">
      <div class="headline"><h2>最新文章 <em>Writing</em></h2><a href="blog/index.html">全部文章</a></div>
      %s
    </section>
  </div>
</main>""" % rows
    return page_shell(SITE["name"], "Melo Zhao 的博客与个人项目。", body, "", "index.html")


def build_blog_index(posts):
    tags = []
    for p in posts:
        for t in p["tags"]:
            if t not in tags:
                tags.append(t)

    filters = [
        '<button class="filter-btn is-on" type="button" data-filter="all">全部 %d</button>'
        % len(posts)
    ]
    for t in tags:
        filters.append(
            '<button class="filter-btn" type="button" data-filter="%s">%s</button>'
            % (esc(t), esc(t))
        )

    # 按年份分组
    groups = {}
    for p in posts:
        groups.setdefault(p["date"].year, []).append(p)

    blocks = []
    for year in sorted(groups, reverse=True):
        items = groups[year]
        rows = "\n".join(post_row(p, prefix="../") for p in items)
        blocks.append(
            '<p class="group-label"><span>%d</span><span>%d 篇</span></p>\n'
            '<div class="grouped" data-year="%d">\n%s\n</div>'
            % (year, len(items), year, rows)
        )

    archive = "\n".join(blocks) if blocks else (
        '<p class="empty-state">还没有文章。在 posts/ 下新建一个 .md，然后跑一次 build.py。</p>'
    )

    body = """
<main class="page">
  <div class="wrap">
    <div class="page-head">
      <p class="eyebrow">Archive</p>
      <h1 class="page-title">全部文章</h1>
      <p class="page-lede">共 %d 篇。</p>
    </div>
    <div class="filter-bar">%s</div>
    <div class="archive">%s</div>
    <p class="empty-state" style="display:none">这个标签下还没有文章。</p>
  </div>
</main>
""" % (
        len(posts),
        "".join(filters),
        archive,
    )

    return page_shell("全部文章", "Melo Zhao 的全部文章归档。", body, "../", "blog/index.html")


def build_post(posts, idx):
    p = posts[idx]
    prev_p = posts[idx + 1] if idx + 1 < len(posts) else None
    next_p = posts[idx - 1] if idx > 0 else None

    toc_html = ""
    if p["toc"]:
        items = "".join(
            '<a class="lvl-%d" href="#%s">%s</a>' % (lv, hid, esc(tx))
            for lv, hid, tx in p["toc"]
        )
        toc_html = (
            '<aside class="toc"><p class="toc-title">文章目录</p>%s</aside>' % items
        )

    nav_parts = []
    if prev_p:
        nav_parts.append(
            '<a class="prev" href="../blog/%s.html"><small>上一篇</small><strong>%s</strong></a>'
            % (prev_p["slug"], esc(prev_p["title"]))
        )
    if next_p:
        nav_parts.append(
            '<a class="next" href="../blog/%s.html"><small>下一篇</small><strong>%s</strong></a>'
            % (next_p["slug"], esc(next_p["title"]))
        )
    postnav = (
        '<nav class="postnav">%s</nav>' % "".join(nav_parts) if nav_parts else ""
    )

    tags = "".join('<span class="tag">%s</span>' % esc(t) for t in p["tags"])

    body = """
<div class="progress" aria-hidden="true"></div>
<main class="wrap">
  <article class="article-wrap">
    <div>
      <header class="article-head">
        <div class="article-meta">
          <time datetime="%s">%s</time><span class="dot"></span><span>%d 分钟阅读</span>%s
        </div>
        <h1 class="article-title">%s</h1>
        <div class="article-hero-rule"></div>
      </header>
      <div class="prose">%s</div>
      %s
    </div>
    %s
  </article>
</main>
""" % (
        p["date_iso"],
        p["date_str"],
        p["minutes"],
        tags,
        esc(p["title"]),
        p["content"],
        postnav,
        toc_html,
    )

    return page_shell(p["title"], p["summary"] or p["title"], body, "../", "blog/index.html")


def build_about():
    body = """
<main class="page">
  <div class="wrap about-min">
    <p class="eyebrow">关于我</p><h1 class="about-name">Melo <i>Zhao</i></h1>
    <p class="about-line">写代码，做计算。这里放文章和做过的工具。</p>
    <p class="about-links">
      <a href="https://github.com/MeloZhao" target="_blank" rel="noopener">GitHub</a>
      <a href="blog/index.html">博客</a>
      <a href="maoxuan/">毛选</a>
      <a href="reading-tree/">牛津树乐园</a>
    </p>
  </div>
</main>
"""
    return page_shell("关于", "关于 Melo Zhao。", body, "", "about.html")


def build_feed(posts):
    items = []
    for p in posts:
        items.append(
            """  <item>
    <title>%s</title>
    <link>%s/blog/%s.html</link>
    <guid>%s/blog/%s.html</guid>
    <pubDate>%s</pubDate>
    <description>%s</description>
  </item>"""
            % (
                esc(p["title"]),
                SITE["url"],
                p["slug"],
                SITE["url"],
                p["slug"],
                p["date"].strftime("%a, %d %b %Y 00:00:00 +0800"),
                esc(p["summary"]),
            )
        )
    return """<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>%s</title>
  <link>%s</link>
  <description>%s</description>
  <language>zh-CN</language>
%s
</channel>
</rss>
""" % (SITE["name"], SITE["url"], SITE["desc"], "\n".join(items))


def build_sitemap(posts):
    urls = ["", "personal.html", "about.html", "blog/index.html", "maoxuan/", "reading-tree/"]
    urls += ["blog/%s.html" % p["slug"] for p in posts]
    body = "".join(
        "  <url><loc>%s/%s</loc></url>\n" % (SITE["url"], u) for u in urls
    )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "%s</urlset>\n" % body
    )


# ---------------------------------------------------------------- main


def main():
    posts = load_posts()
    if not BLOG_DIR.exists():
        BLOG_DIR.mkdir(parents=True)

    (ROOT / "personal.html").write_text(build_index(posts), encoding="utf-8")
    shutil.copyfile(ROOT / "templates/software.html", ROOT / "index.html")
    (ROOT / "about.html").write_text(build_about(), encoding="utf-8")
    (BLOG_DIR / "index.html").write_text(build_blog_index(posts), encoding="utf-8")

    for i, p in enumerate(posts):
        (BLOG_DIR / ("%s.html" % p["slug"])).write_text(
            build_post(posts, i), encoding="utf-8"
        )

    (ROOT / "feed.xml").write_text(build_feed(posts), encoding="utf-8")
    (ROOT / "sitemap.xml").write_text(build_sitemap(posts), encoding="utf-8")
    (ROOT / ".nojekyll").write_text("", encoding="utf-8")

    # 清理已删除文章的残留页面
    keep = {"index.html"} | {"%s.html" % p["slug"] for p in posts}
    for f in BLOG_DIR.glob("*.html"):
        if f.name not in keep:
            f.unlink()

    print("✓ 构建完成：%d 篇文章" % len(posts))
    for p in posts:
        print("  · blog/%s.html  %s" % (p["slug"], p["title"]))
    print("  · index.html / about.html / blog/index.html")


if __name__ == "__main__":
    main()
    if "--serve" in sys.argv:
        import http.server
        import socketserver

        os.chdir(ROOT)
        port = 4000
        handler = http.server.SimpleHTTPRequestHandler
        print("\n→ http://127.0.0.1:%d\n" % port)
        with socketserver.TCPServer(("127.0.0.1", port), handler) as httpd:
            httpd.serve_forever()
