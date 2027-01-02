const byId = id => document.getElementById(id);
const lang = byId("lang"), dialog = byId("lightbox");
const labels = [...document.querySelectorAll("[data-en]")];
labels.forEach(el => { el.dataset.zh = el.innerHTML; });

let english = !navigator.language.toLowerCase().startsWith("zh");
try {
  const saved = localStorage.getItem("melo-site-lang");
  if (saved) english = saved === "en";
} catch {}

const studioItems = [
  {
    app: "ComplexScope",
    file: "zh_pocket",
    anchor: "#complexscope",
    preview: "complex",
    tab: 0,
    zh: {
      title: "原创 2D 口袋彩带 / 真实侧链与 3D 结合口袋联动",
      desc: "纯 Rust ChemDraw 规范键角绘制配体与手性楔键，围绕配体生成理化渐变口袋彩带与肽链主链黑线；支持 Pocket（理化水滴）与 Scientific（真实 20 氨基酸侧链）等 5 套样式，实时同步 3D 半透明蛋白口袋与距离标注。",
      points: [
        "5 套出版预设一键切换（Pocket / Scientific / Minimal / Detailed / Classic）",
        "覆盖氢键、疏水、盐桥、π-π、π-阳离子、卤键、金属配位与水桥检测",
        "支持残基与标签手动拖拽、透明/纯白底矢量 SVG 与 3× 高清 PNG 导出"
      ]
    },
    en: {
      title: "Original 2D Pocket Ribbon, Real Sidechains & Synced 3D Pocket",
      desc: "Pure-Rust ChemDraw 2D ligand layout with chiral wedges, multi-color pocket contour ribbon and sequential backbone chains; switch effortlessly between Pocket teardrops and Scientific real sidechains alongside a translucent 3D pocket view.",
      points: [
        "5 publication presets (Pocket, Scientific, Minimal, Detailed, Classic)",
        "H-bond, hydrophobic, salt bridge, π-π, π-cation, halogen, metal & water bridges",
        "Draggable residues/labels with flat-white or transparent SVG & 3× PNG export"
      ]
    }
  },
  {
    app: "ComplexScope",
    file: "zh_hydro",
    anchor: "#complexscope",
    preview: "complex",
    tab: 1,
    zh: {
      title: "离线 3D 分子表面、静电势与亲疏水映射",
      desc: "内建 Mol* WebGL2 离线引擎，一键切换描边、Cartoon、静电势表面与亲疏水表面，附带规范色标、对象分组栏与命令行控制。",
      points: [
        "库仑静电势与亲疏水分子表面实时渲染并自带图例色标",
        "右侧 PyMOL 风格对象栏 (A·S·H·C) 与 CMD> 命令栏",
        "抓拍 3D 高清画面自动归档至统一预设图库"
      ]
    },
    en: {
      title: "Offline 3D Electrostatic & Hydrophobicity Surfaces",
      desc: "Embedded offline Mol* WebGL2 viewer with one-click Outline, Cartoon, Electrostatic and Hydrophobicity surfaces, colorbars, object panel and command bar.",
      points: [
        "Coulombic electrostatic and hydrophobicity molecular surfaces with colorbars",
        "PyMOL-style A·S·H·C object control panel and CMD> bar",
        "One-click 3D snapshots archived directly into the Preset Gallery"
      ]
    }
  },
  {
    app: "ComplexScope",
    file: "zh_md",
    anchor: "#complexscope",
    preview: "complex",
    tab: 2,
    zh: {
      title: "原生 GROMACS XTC 轨迹分析与 2D 自由能景观",
      desc: "纯 Rust 原生读取 .xtc 与多 MODEL .pdb 轨迹，无需额外 Python 环境即可计算 RMSD、RMSF、Rg、SASA、RDF、接触占有率与 2D FEL。",
      points: [
        "3D 视图支持连续轨迹播放与一键跳转 FEL 最低能构象帧",
        "无网格线纯白底科研曲线，支持单图与整套图库批量导出",
        "单程序内置 CLI 与 MCP Server，可直接接入 AI Agent 工作流"
      ]
    },
    en: {
      title: "Native GROMACS XTC Analytics & 2D Free Energy Landscape",
      desc: "Pure Rust reader for .xtc and multi-MODEL .pdb trajectories — compute RMSD, RMSF, Rg, SASA, RDF, contact occupancy and 2D FEL with zero Python setup.",
      points: [
        "Smooth 3D trajectory playback with one-click jump to FEL global minimum",
        "Clean grid-free flat-white publication plots with batch folder export",
        "Unified single binary with built-in CLI and MCP Server"
      ]
    }
  },
  {
    app: "BreezeShell",
    file: "zh_sge",
    anchor: "#breezeshell",
    preview: "breeze",
    tab: 0,
    zh: {
      title: "并发 SGE 集群队列监控与完工通知",
      desc: "连接计算节点即后台高速加载队列状态，中文/英文清晰展示运行中、排队中与异常报错作业，支持盯住指定任务并在完工时发送桌面与邮件通知。",
      points: [
        "无锁并发抓取 qstat，避免阻塞终端输入与 SFTP 浏览",
        "清晰文字化作业状态、队列负载总览与一键日志定位",
        "内置加密 SMTP 邮件通知配置，长跑模拟安心离席"
      ]
    },
    en: {
      title: "Concurrent SGE Queue Monitor & Completion Alerts",
      desc: "Preloads SGE queue status in the background on connect with readable Running/Queued/Error states, job watching, and desktop or SMTP email alerts.",
      points: [
        "Lock-free concurrent qstat polling that never blocks terminal or SFTP",
        "Human-readable job status badges, queue utilization and log lookup",
        "DPAPI-encrypted SMTP email alerts for overnight simulations"
      ]
    }
  },
  {
    app: "BreezeShell",
    file: "zh_sftp",
    anchor: "#breezeshell",
    preview: "breeze",
    tab: 1,
    zh: {
      title: "SSH 终端与 SFTP 目录双向同步",
      desc: "在终端 cd 切换目录时 SFTP 自动跟随，在 SFTP 双击目录时终端同步跳转；支持拖放上传下载、权限修改、远端 3D 蛋白与 XVG/DAT 多曲线即时预览。",
      points: [
        "自动读取 ~/.ssh/config 与 DPAPI 加密保存凭据",
        "支持多选 XVG/DAT 文件同图绘制并导出 300 DPI PNG/SVG",
        "单程序内置 12-Tool MCP Server 与 CLI 远程执行能力"
      ]
    },
    en: {
      title: "Two-Way Synced SSH Terminal & SFTP Workspace",
      desc: "Terminal cd updates SFTP automatically and vice versa; drag-and-drop transfers, chmod dialog, plus instant 3D protein and XVG/DAT curve previews.",
      points: [
        "Reads ~/.ssh/config automatically with Windows DPAPI credential storage",
        "Multi-select XVG/DAT files for instant multi-curve publication plotting",
        "Single binary with 12-Tool MCP Server and headless CLI"
      ]
    }
  },
  {
    app: "BreezeShell",
    file: "en_darkfiles",
    anchor: "#breezeshell",
    preview: "breeze",
    tab: 2,
    zh: {
      title: "克制液态玻璃深浅双主题与竖列编辑",
      desc: "跟随系统或手动切换白天/深夜模式；支持十万行级大文件流畅打开、竖列选择编辑与宏录制，全局中英文无缝切换。",
      points: [
        "Antigravity 风格低饱和微玻璃视觉，长时专注不刺眼",
        "虚拟化十万行文本编辑器，支持竖列选区与批量替换",
        "Ctrl+K 全局命令面板快速直达主机、书签与常用命令"
      ]
    },
    en: {
      title: "Restrained Liquid-Glass Themes & Column Editor",
      desc: "Follows system or manual Light/Dark mode with global bilingual UI, plus a virtualized 100k-line column-select editor and macro recorder.",
      points: [
        "Restrained low-saturation glass UI comfortable for long HPC sessions",
        "Virtualized column-selection editor for PDB, GRO and log files",
        "Ctrl+K command palette to jump to hosts, bookmarks and snippets"
      ]
    }
  }
];

const shots = {
  complex: [
    ["zh_pocket", "2D / 3D 口袋联动", "2D / 3D Pocket", "ComplexScope v2.6 · 2D 口袋彩带与 3D 半透明蛋白口袋实时联动", "ComplexScope v2.6 · Synced 2D pocket ribbon and translucent 3D binding pocket"],
    ["zh_scientific", "2D 真实侧链", "2D Sidechains", "ComplexScope v2.6 · Scientific 模式真实氨基酸侧链、口袋彩带与多列图例", "ComplexScope v2.6 · Scientific real amino-acid sidechains, pocket ribbon and multi-column legend"],
    ["zh_hydro", "3D 分子表面", "3D Surfaces", "ComplexScope · 离线 Mol* 亲疏水 / 静电势分子表面与色标", "ComplexScope · Offline Mol* hydrophobicity and electrostatic molecular surfaces"],
    ["zh_md", "MD 轨迹分析", "MD Trajectory", "ComplexScope · 原生 GROMACS XTC 轨迹分析与 2D 自由能景观", "ComplexScope · Native GROMACS XTC trajectory analytics and 2D FEL"]
  ],
  breeze: [
    ["zh_sge", "SGE 队列监控", "SGE Monitor", "BreezeShell · 并发 SGE 队列监控与文字化状态总览", "BreezeShell · Concurrent SGE queue monitor with readable job states"],
    ["zh_sftp", "同步 SFTP", "Synced SFTP", "BreezeShell · 终端⇄SFTP 双向目录同步与远端文件管理", "BreezeShell · Two-way synced terminal and SFTP file browser"],
    ["en_darkfiles", "深色工作台", "Dark Workspace", "BreezeShell · 深夜模式与全局英文界面实景", "BreezeShell · Dark theme with global English interface"]
  ]
};

let activeStudio = 0;

function renderStudio(index, animate = true) {
  activeStudio = index;
  const item = studioItems[index];
  const copy = english ? item.en : item.zh;
  const frame = byId("studio-zoom");
  const img = byId("studio-img");
  if (!frame || !img) return;

  for (const btn of document.querySelectorAll("[data-studio]")) {
    btn.setAttribute("aria-selected", String(Number(btn.dataset.studio) === index));
  }
  const src = "assets/software/" + item.file + ".png";
  if (animate && !img.src.endsWith(src)) {
    frame.classList.add("is-swapping");
    setTimeout(() => {
      img.src = src;
      img.alt = item.app + " · " + copy.title;
      frame.href = src;
      frame.classList.remove("is-swapping");
    }, 110);
  } else {
    img.src = src;
    img.alt = item.app + " · " + copy.title;
    frame.href = src;
  }
  frame.dataset.preview = item.preview;
  frame.dataset.tab = String(item.tab);
  byId("studio-app").textContent = item.app;
  byId("studio-title").textContent = copy.title;
  byId("studio-desc").textContent = copy.desc;
  const ul = byId("studio-points");
  ul.replaceChildren();
  for (const pt of copy.points) {
    const li = document.createElement("li");
    li.textContent = pt;
    ul.append(li);
  }
  byId("studio-dl").href = item.anchor;
}

function applyLanguage() {
  document.documentElement.lang = english ? "en" : "zh-CN";
  document.title = english ? "ComplexScope & BreezeShell" : "ComplexScope 和 BreezeShell";
  labels.forEach(el => {
    if (english) el.textContent = el.dataset.en;
    else el.innerHTML = el.dataset.zh;
  });
  const cliCode = byId("cli-code");
  if (cliCode) {
    cliCode.textContent = english
      ? "# Check version & runtime\nComplexScope.exe --version\nBreezeShell.exe --version\n\n# Start MCP Server over stdio JSON-RPC\nComplexScope.exe mcp\nBreezeShell.exe mcp"
      : "# 检查版本与环境\nComplexScope.exe --version\nBreezeShell.exe --version\n\n# 以标准 stdio JSON-RPC 模式启动 MCP Server\nComplexScope.exe mcp\nBreezeShell.exe mcp";
  }
  lang.textContent = english ? "中文" : "EN";
  lang.setAttribute("aria-label", english ? "切换至中文" : "Switch to English");
  byId("close").setAttribute("aria-label", english ? "Close" : "关闭");
  const reset3d = byId("reset-3d");
  if (reset3d) {
    const tip = english ? "Reset 3D view" : "重置视角";
    reset3d.setAttribute("aria-label", tip);
    reset3d.title = tip;
  }
  renderStudio(activeStudio, false);
}

lang.onclick = () => {
  english = !english;
  applyLanguage();
  try { localStorage.setItem("melo-site-lang", english ? "en" : "zh"); } catch {}
};

for (const btn of document.querySelectorAll("[data-studio]")) {
  btn.onclick = () => renderStudio(Number(btn.dataset.studio), true);
}
for (const jump of document.querySelectorAll("[data-studio-jump]")) {
  jump.onclick = () => renderStudio(Number(jump.dataset.studioJump), false);
}

function openPreview(productKey, tabIndex) {
  if (!dialog || !dialog.showModal) return;
  const title = productKey === "complex" ? "ComplexScope" : "BreezeShell";
  byId("product").textContent = title;
  const tabs = byId("tabs");
  tabs.replaceChildren();
  for (const [file, zh, en, capZh, capEn] of shots[productKey]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = english ? en : zh;
    button.onclick = () => {
      for (const b of tabs.children) b.setAttribute("aria-pressed", String(b === button));
      byId("shot").src = "assets/software/" + file + ".png";
      byId("shot").alt = title + " · " + button.textContent;
      byId("shot-cap").textContent = english ? capEn : capZh;
    };
    tabs.append(button);
  }
  (tabs.children[tabIndex] || tabs.children[0]).click();
  dialog.showModal();
}

for (const link of document.querySelectorAll("[data-preview]")) {
  link.onclick = e => {
    if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openPreview(link.dataset.preview, Number(link.dataset.tab || 0));
  };
}
const studioZoom = byId("studio-zoom");
if (studioZoom) {
  studioZoom.onclick = e => {
    if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openPreview(studioZoom.dataset.preview || "complex", Number(studioZoom.dataset.tab || 0));
  };
}

byId("close").onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

// Interactive Guide Tabs (ComplexScope / BreezeShell / CLI & MCP) + Copy Code Buttons
for (const btn of document.querySelectorAll("[data-guide-tab]")) {
  btn.addEventListener("click", () => {
    const target = btn.dataset.guideTab;
    for (const b of document.querySelectorAll("[data-guide-tab]")) {
      b.setAttribute("aria-selected", String(b.dataset.guideTab === target));
    }
    for (const panel of document.querySelectorAll("[data-guide-panel]")) {
      panel.hidden = panel.dataset.guidePanel !== target;
    }
  });
}

for (const cbtn of document.querySelectorAll("[data-copy-target]")) {
  cbtn.addEventListener("click", async () => {
    const el = byId(cbtn.dataset.copyTarget);
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent || "");
      const prev = cbtn.textContent;
      cbtn.textContent = english ? "Copied ✓" : "已复制 ✓";
      setTimeout(() => { cbtn.textContent = prev; }, 1600);
    } catch {}
  });
}

applyLanguage();
lang.hidden = false;

// Scroll Narrative, Adaptive Glass Header & One-Time Reveals
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const header = byId("topbar");
  const hero = byId("hero");
  const studio = byId("studio");
  const studioFrame = byId("studio-zoom");
  const switchLinks = [...document.querySelectorAll(".switch a")];
  const cards = [...document.querySelectorAll(".product-card")];

  if ("IntersectionObserver" in window && !reduce.matches) {
    const io = new IntersectionObserver(entries => {
      for (const ent of entries) {
        if (ent.isIntersecting) {
          ent.target.classList.add("is-visible");
          io.unobserve(ent.target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-visible"));
  }

  let pending = false;
  function refresh() {
    pending = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty("--read", total > 0 ? Math.min(1, scrollY / total) : 0);

    // Adaptive glass header: transparent on hero top, dark glass on dark bands, frosted light glass on light sections!
    const navY = 42;
    const heroRect = hero.getBoundingClientRect();
    const studioRect = studio.getBoundingClientRect();
    const overDark = (heroRect.bottom > navY) || (studioRect.top <= navY && studioRect.bottom > navY);
    header.classList.toggle("on-light", !overDark);
    header.classList.toggle("on-dark", overDark && scrollY > 24);

    if (studioFrame) {
      const sr = studio.getBoundingClientRect();
      const prog = reduce.matches ? 0 : Math.max(0, Math.min(1, (sr.top - innerHeight * 0.15) / innerHeight));
      studioFrame.style.setProperty("--studio-p", prog.toFixed(3));
    }

    let best = Infinity, active = cards[0];
    for (const node of cards) {
      const rect = node.getBoundingClientRect();
      const d = rect.top + rect.height / 2 - innerHeight * 0.55;
      if (Math.abs(d) < best) { best = Math.abs(d); active = node; }
      node.style.setProperty("--entry", reduce.matches ? 0 : Math.max(0, Math.min(1, d / innerHeight * 1.5)).toFixed(3));
    }
    if (active) {
      for (const link of switchLinks) {
        if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }
  function queue() { if (!pending) { pending = true; requestAnimationFrame(refresh); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue, { passive: true });
  reduce.addEventListener("change", queue);
  new ResizeObserver(queue).observe(document.body);
  refresh();

  for (const el of document.querySelectorAll(".screen")) {
    const move = (x, y) => { el.style.setProperty("--x", x); el.style.setProperty("--y", y); };
    el.addEventListener("pointermove", e => {
      if (reduce.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      move(((e.clientX - r.left) / r.width - 0.5).toFixed(3), ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    el.addEventListener("pointerleave", () => move(0, 0));
  }
})();
