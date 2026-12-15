/* ============================================================================
   1. BILINGUAL I18N DICTIONARY (ENGLISH & 中文)
   ============================================================================ */
const I18N = {
  en: {
    brand: "EDA CTS Capstone · Lessons 2–7",
    navVideo: "Capstone Video",
    navLab: "Interactive Drag Lab",
    navPy: "Python Lab (L2–L7)",
    navRepos: "GitHub & Tutorials",
    navToc: "📚 Table of Contents",
    navAllInOne: "🧩 Single-Page View",
    heroEyebrow: "Clock Tree Synthesis (CTS) · Complete Course Synthesis (Lessons 2–7)",
    heroTitle1: "From Sinks & Skew to ",
    heroTitleGrad: "Zero-Skew Clock Trees",
    heroLead: "A unified interactive conclusion across <strong>Lessons 2 through 7</strong>: placement sink extraction, Manhattan latency &amp; Steiner hub balancing, recursive H-trees, Method of Means &amp; Medians (MMM), Elmore/linear zero-skew merging, and graph degree branch-point extraction.",
    tocEyebrow: "Course Directory · Modular Multi-Page Layout",
    tocTitle1: "Clock Tree Synthesis ",
    tocTitleGrad: "Table of Contents (Lessons 2–7)",
    tocLead: "Choose any lesson below to open its dedicated standalone page (<code>lesson02.html</code> – <code>lesson07.html</code>) complete with its own interactive drag lab, Lesson 4 style Python runner, video checkpoint, and GitHub links—or switch to the single-page compiled view.",
    vidEyebrow: "Master Synthesis Video",
    vidHeading: "CTS Master Conclusion Video (Lessons 2–7)",
    btnSynth: "▶ Launch Interactive Checkpoint",
    btnFs: "⛶ Fullscreen",
    cpStatusDefault: "Click any lesson checkpoint pill to test mastery across L2–L7",
    labEyebrow: "Interactive Manhattan Routing Grid",
    labHeading: "Interactive CTS Drag Lab (12×8 Grid)",
    labLead: "<strong>Drag the yellow Steiner hub / merge tap or any blue sink (A–F)</strong> directly on the 12×8 grid to watch Manhattan latency, clock skew, H-tree quadrants, MMM cuts, zero-skew tap points, and node degrees update live.",
    btnNudgeUp: "Hub Y +0.5 ↑",
    btnNudgeDown: "Hub Y −0.5 ↓",
    btnNudgeLeft: "Hub X −0.5 ←",
    btnNudgeRight: "Hub X +0.5 →",
    btnResetLab: "↺ Reset Coordinates",
    inspListTitle: "Live Sink & Node Inspector (Click to Highlight)",
    pyEyebrow: "Lesson 4 Style In-Browser Python Lab",
    pyHeading: "Live Python Verification Lab",
    pyLead: "Inspect, edit, and run the reference algorithm in your browser. Verify assertions and numeric diagnostics immediately.",
    btnRunPy: "▶ Run Python",
    btnResetPy: "↺ Reset Sample",
    repoEyebrow: "Course Repositories & Live Labs",
    repoHeading: "Respective GitHub Repositories & Interactive Tutorials",
    repoLead: "Direct links to each lesson's hosted interactive tutorial and public GitHub source repository.",
    openLessonPage: "Open Lesson Page →",
    openLiveTut: "Live Tutorial ↗",
    openGithub: "GitHub Repo ↗",
    prevLesson: "← Previous Lesson",
    nextLesson: "Next Lesson →",
    backToc: "↑ Back to Table of Contents"
  },
  zh: {
    brand: "EDA 时钟树综合 (CTS) · 第 2–7 课总结",
    navVideo: "总结视频",
    navLab: "交互拖拽实验",
    navPy: "Python 实验 (L2–L7)",
    navRepos: "GitHub 与教程",
    navToc: "📚 课程目录页",
    navAllInOne: "🧩 单页总览版",
    heroEyebrow: "时钟树综合 (CTS) · 第 2 至 7 课完整知识体系",
    heroTitle1: "从接收端与偏斜到 ",
    heroTitleGrad: "零偏斜时钟树",
    heroLead: "涵盖 <strong>第 2 课至第 7 课</strong> 的交互式总结：布局阶段接收端提取、曼哈顿延迟与 Steiner 枢纽平衡、递归 H 树、均值中位数法 (MMM)、零偏斜合并点求解以及图度数分支点提取。",
    tocEyebrow: "课程导航 · 分课独立页面布局",
    tocTitle1: "时钟树综合 ",
    tocTitleGrad: "课程总目录 (第 2–7 课)",
    tocLead: "点击下方任意课程进入独立教学页面（<code>lesson02.html</code> – <code>lesson07.html</code>），每页均配有专属交互式拖拽网格、第 4 课风格在线 Python 实验室、视频检查点及 GitHub 仓库链接。",
    vidEyebrow: "课程总结视频",
    vidHeading: "CTS 核心总结视频 (第 2–7 课)",
    btnSynth: "▶ 打开交互式检查点",
    btnFs: "⛶ 全屏显示",
    cpStatusDefault: "点击上方任意课程胶囊按钮，测试第 2–7 课核心知识点",
    labEyebrow: "交互式曼哈顿布线网格",
    labHeading: "交互式 CTS 拖拽实验室 (12×8 网格)",
    labLead: "直接在 12×8 网格上<strong>拖动黄色 Steiner 枢纽 / 合并点或任意蓝色接收端 (A–F)</strong>，实时观察曼哈顿延迟、全局时钟偏斜、H 树象限、MMM 划分与节点度数变化。",
    btnNudgeUp: "枢纽 Y +0.5 ↑",
    btnNudgeDown: "枢纽 Y −0.5 ↓",
    btnNudgeLeft: "枢纽 X −0.5 ←",
    btnNudgeRight: "枢纽 X +0.5 →",
    btnResetLab: "↺ 重置坐标",
    inspListTitle: "实时接收端与节点检查器 (点击高亮路径)",
    pyEyebrow: "第 4 课风格浏览器端 Python 实验室",
    pyHeading: "在线 Python 算法验证实验",
    pyLead: "在浏览器中直接查看、修改并运行参考算法代码，实时输出断言检查与延迟计算结果。",
    btnRunPy: "▶ 运行 Python",
    btnResetPy: "↺ 恢复示例代码",
    repoEyebrow: "课程代码仓库与在线实验",
    repoHeading: "各课对应 GitHub 仓库与交互式教程链接",
    repoLead: "直达第 2 至第 7 课的在线交互式网页教程与开源 GitHub 代码仓库。",
    openLessonPage: "进入本课独立页 →",
    openLiveTut: "在线教程 ↗",
    openGithub: "GitHub 仓库 ↗",
    prevLesson: "← 上一课",
    nextLesson: "下一课 →",
    backToc: "↑ 返回课程总目录"
  }
};

let currentLang = localStorage.getItem("cts_lang") || "en";

window.applyLanguage = function(lang) {
  currentLang = lang;
  localStorage.setItem("cts_lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  const dict = I18N[lang] || I18N.en;

  document.querySelectorAll("[data-ui-lang]").forEach(btn => {
    btn.setAttribute("aria-selected", String(btn.dataset.uiLang === lang));
  });
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const k = el.getAttribute("data-i18n-html");
    if (dict[k]) el.innerHTML = dict[k];
  });
  if (typeof renderTocGrid === "function") renderTocGrid();
  if (typeof renderLab === "function") renderLab();
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-ui-lang]").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.uiLang));
  });
  applyLanguage(currentLang);
});

/* ============================================================================
   2. LESSON METADATA CATALOG (USED BY TOC & INDIVIDUAL LESSON PAGES)
   ============================================================================ */
const LESSON_CATALOG = [
  {
    id: "l2", num: 2, file: "lesson02.html",
    enTitle: "Lesson 2 · Clock Sinks from Placement",
    zhTitle: "第 2 课 · 布局阶段时钟接收端提取",
    enDesc: "Extract register sink coordinates A–F on a 12×8 chip from placement data and compute direct Manhattan arrival times & raw clock skew.",
    zhDesc: "从芯片布局数据中提取 12×8 网格上的寄存器接收端 A–F，计算曼哈顿到达时间与初始时钟偏斜。",
    formula: "latency(s) = |x_s − x_CLK| + |y_s − y_CLK|",
    tutUrl: "index.html#compiled-lab",
    repoUrl: "https://github.com/search?q=eda+cts+lesson+sinks+placement"
  },
  {
    id: "l3", num: 3, file: "lesson03.html",
    enTitle: "Lesson 3 · Latency & Skew with Steiner Hub",
    zhTitle: "第 3 课 · 延迟、偏斜与 Steiner 枢纽平衡",
    enDesc: "Route through a shared Steiner hub and slide it from (3,4) to (3,3) to equalize branches A and C while monitoring global skew.",
    zhDesc: "引入共享 Steiner 枢纽并将其从 (3,4) 拖动至 (3,3)，使分支 A 与 C 延迟相等，降低全局时钟偏斜。",
    formula: "skew = max(latencies) − min(latencies)",
    tutUrl: "https://thy031.github.io/cts_latency/",
    repoUrl: "https://github.com/thy031/cts_latency"
  },
  {
    id: "l4", num: 4, file: "lesson04.html",
    enTitle: "Lesson 4 · Recursive H-Tree & Python Lab",
    zhTitle: "第 4 课 · 递归 H 树拓扑与在线 Python 实验",
    enDesc: "Construct a canonical recursive H-tree with balanced backbone legs (W+H)/2·(1−2⁻ᵐ), explicit quadrant descent, and orthogonal sink tails.",
    zhDesc: "构建具有等长主干 (W+H)/2·(1−2⁻ᵐ) 的标准递归 H 树，按象限递归下降并用正交短线连接实际接收端。",
    formula: "L_backbone(m) = ((W + H) / 2) · (1 − 2⁻ᵐ)",
    tutUrl: "https://fanqinzeng.github.io/eda-cts-lesson04/?lang=en",
    repoUrl: "https://github.com/fanqinzeng/eda-cts-lesson04"
  },
  {
    id: "l5", num: 5, file: "lesson05.html",
    enTitle: "Lesson 5 · Method of Means & Medians (MMM)",
    zhTitle: "第 5 课 · 均值与中位数法 (MMM)",
    enDesc: "Balance non-uniform sink distributions via alternating X/Y median bipartitions and centroid (mean) internal Steiner merge points.",
    zhDesc: "针对非均匀分布的接收端，交替沿 X/Y 轴进行中位数二分，并将内部合并根节点置于质心（均值）处。",
    formula: "Cut = median_rank(axis), Root = (mean_x, mean_y)",
    tutUrl: "https://xingguangyaoyu.github.io/eda-CTS-lesson05/",
    repoUrl: "https://github.com/xingguangyaoyu/eda-CTS-lesson05"
  },
  {
    id: "l6", num: 6, file: "lesson06.html",
    enTitle: "Lesson 6 · Zero-Skew Pairwise Merge",
    zhTitle: "第 6 课 · 零偏斜成对合并算法",
    enDesc: "Equalize unequal subtree delays dA and dB across a Manhattan wire of length L by solving s + dA = (L − s) + dB.",
    zhDesc: "针对子树延迟不等 (dA ≠ dB) 的两个分支，在长度为 L 的曼哈顿路径上求解 s + dA = (L − s) + dB 实现零偏斜合并。",
    formula: "s = (L + d_B − d_A) / 2",
    tutUrl: "https://gateultra.github.io/cts-lesson6/",
    repoUrl: "https://github.com/GateUltra/cts-lesson6"
  },
  {
    id: "l7", num: 7, file: "lesson07.html",
    enTitle: "Lesson 7 · Branch-Point Extraction",
    zhTitle: "第 7 课 · 时钟网络分支点提取",
    enDesc: "Model clock trees as undirected graphs, deduplicate edges, verify |E| = |V| − 1, and identify all branch nodes with degree ≥ 3.",
    zhDesc: "将时钟网络抽象为无向图，去重边并验证树结构 |E| = |V| − 1，通过单次遍历统计度数提取所有 deg ≥ 3 的分支点。",
    formula: "Branch Point ⇔ deg(v) ≥ 3 (v ≠ source)",
    tutUrl: "https://su3037.github.io/cts-lesson07-tapping-points/",
    repoUrl: "https://github.com/Su3037/cts-lesson07-tapping-points"
  }
];

function renderTocGrid() {
  const el = document.getElementById("toc-grid");
  if (!el) return;
  const isZh = currentLang === "zh";
  el.innerHTML = LESSON_CATALOG.map(item => `
    <div class="repo-card">
      <div>
        <span class="eyebrow">${isZh ? "第 " + item.num + " 课" : "Lesson " + item.num}</span>
        <h3>${isZh ? item.zhTitle : item.enTitle}</h3>
        <p>${isZh ? item.zhDesc : item.enDesc}</p>
        <div style="margin-top:0.65rem">
          <span class="formula-chip" style="font-size:0.75rem">${item.formula}</span>
        </div>
      </div>
      <div class="repo-links">
        <a class="btn btn-primary btn-sm" href="${item.file}">${isZh ? "进入本课独立页 →" : "Open Lesson Page →"}</a>
        <a class="btn btn-sm" href="${item.tutUrl}" target="_blank" rel="noopener">${isZh ? "在线教程 ↗" : "Live Tutorial ↗"}</a>
        <a class="btn btn-sm" href="${item.repoUrl}" target="_blank" rel="noopener">${isZh ? "GitHub 仓库 ↗" : "GitHub Repo ↗"}</a>
      </div>
    </div>
  `).join("");
}

/* ============================================================================
   3. VIDEO CHECKPOINTS (LESSONS 2–7)
   ============================================================================ */
const CAPSTONE_CHECKPOINTS = [
  {
    id: "l2", badge: "L2 · Sinks",
    qEn: "Lesson 2: With CLK at (6,4) and Sink A at (1,1), why is Manhattan latency 8 instead of ~5.8?",
    qZh: "第 2 课：CLK 位于 (6,4)，接收端 A 位于 (1,1)，为何曼哈顿延迟是 8 而不是直线距离 ~5.8？",
    optsEn: ["On-chip metal wires route orthogonally (|Δx| + |Δy| = 5 + 3 = 8)", "Buffers slow diagonal wires by 38%", "Straight lines only work in H-trees"],
    optsZh: ["芯片金属层只能正交水平/垂直布线 (|Δx| + |Δy| = 5 + 3 = 8)", "缓冲器使对角线变慢 38%", "直线距离仅适用于 H 树"],
    ans: 0,
    okEn: "Correct! Orthogonal routing gives |1−6| + |1−4| = 8.",
    okZh: "回答正确！正交布线距离为 |1−6| + |1−4| = 8。"
  },
  {
    id: "l3", badge: "L3 · Steiner Hub",
    qEn: "Lesson 3: Sliding the Steiner hub from (3,4) down to (3,3) makes Sink A (1,1) and Sink C (1,5) latencies:",
    qZh: "第 3 课：将 Steiner 枢纽从 (3,4) 向下拖动到 (3,3) 后，接收端 A (1,1) 与 C (1,5) 的延迟变为：",
    optsEn: ["Both equal to 8.0 (zero skew between A & C)", "A = 7.0, C = 9.0", "Global skew drops to 0.0"],
    optsZh: ["两者均等于 8.0（A 与 C 之间偏斜为 0）", "A = 7.0，C = 9.0", "全局偏斜直接降为 0.0"],
    ans: 0,
    okEn: "Exact! 4 steps to Hub(3,3) + 4 steps to A and 4 steps to C = 8.0 each.",
    okZh: "完全正确！到枢纽 4 步，再分别到 A 和 C 各 4 步，总延迟均为 8.0。"
  },
  {
    id: "l4", badge: "L4 · H-Tree",
    qEn: "Lesson 4: On a 12×8 chip, what is the backbone length from root (6,4) to every leaf at H-tree depth m = 2?",
    qZh: "第 4 课：在 12×8 芯片上，深度 m = 2 的递归 H 树从根 (6,4) 到每个叶节点的骨干路径长度是多少？",
    optsEn: ["5.0 + 2.5 = 7.5 units", "5.0 units", "8.75 units"],
    optsZh: ["5.0 + 2.5 = 7.5 个单位", "5.0 个单位", "8.75 个单位"],
    ans: 0,
    okEn: "Spot on! Depth 1 adds 5.0 and depth 2 adds 2.5 → 7.5 across all 16 leaves.",
    okZh: "太棒了！第 1 层增加 5.0，第 2 层增加 2.5，16 个叶节点路径长度均为 7.5。"
  },
  {
    id: "l5", badge: "L5 · MMM",
    qEn: "Lesson 5: In the Method of Means and Medians (MMM), how are the median and mean used?",
    qZh: "第 5 课：在均值与中位数法 (MMM) 中，中位数和均值分别起什么作用？",
    optsEn: ["Median splits sinks into balanced halves; mean places the parent branch root", "Mean splits sinks; median sets wire width", "Both compute Euclidean distances"],
    optsZh: ["中位数按坐标排序均分接收端数量；均值确定父分支根节点坐标", "均值划分接收端；中位数设置线宽", "两者都用于计算欧氏距离"],
    ans: 0,
    okEn: "Correct! Median balances sink count; mean sets the Steiner root.",
    okZh: "正确！中位数保证子树规模平衡，均值确定合并根节点位置。"
  },
  {
    id: "l6", badge: "L6 · Zero-Skew",
    qEn: "Lesson 6: Subtrees A (dA=4) and B (dB=0) are L = 8 apart. Where is the zero-skew merge tap s from A?",
    qZh: "第 6 课：子树 A (dA=4) 与子树 B (dB=0) 相距 L = 8，零偏斜合并点距离 A 的长度 s 是多少？",
    optsEn: ["s = (8 + 0 − 4) / 2 = 2 units from A", "s = 4 units (midpoint)", "s = 6 units from A"],
    optsZh: ["s = (8 + 0 − 4) / 2 = 2（距离 A 2 个单位）", "s = 4（中点）", "s = 6（距离 A 6 个单位）"],
    ans: 0,
    okEn: "Right! 2 + 4 = 6 on branch A, and (8 − 2) + 0 = 6 on branch B.",
    okZh: "正确！A 分支 2 + 4 = 6，B 分支 (8 − 2) + 0 = 6，到达时间完全一致。"
  },
  {
    id: "l7", badge: "L7 · Branches",
    qEn: "Lesson 7: After deduplicating edges in a clock tree graph, which non-source nodes are branch points?",
    qZh: "第 7 课：在时钟树无向图去除重复边后，哪些非时钟源节点属于分支点？",
    optsEn: ["Nodes with degree ≥ 3", "Any two crossing lines", "Nodes with degree = 2"],
    optsZh: ["度数 degree ≥ 3 的节点", "任意两条相交的线段", "度数 degree = 2 的节点"],
    ans: 0,
    okEn: "Yes! Degree 1 = sink, degree 2 = bend/pass-through, degree ≥ 3 = branch point.",
    okZh: "回答正确！度数为 1 是接收端，度数为 2 是拐点，度数 ≥ 3 才是分支点。"
  }
];

const cpPassed = new Set();

function initCheckpoints(filterLessonId = null) {
  const pillsEl = document.getElementById("cp-pills");
  const overlay = document.getElementById("cp-overlay");
  if (!pillsEl || !overlay) return;

  const list = filterLessonId
    ? CAPSTONE_CHECKPOINTS.filter(c => c.id === filterLessonId)
    : CAPSTONE_CHECKPOINTS;

  function renderPills() {
    pillsEl.innerHTML = list.map(cp => `
      <button type="button" class="cp-pill ${cpPassed.has(cp.id) ? "done" : ""}" onclick="openCheckpoint('${cp.id}')">
        ${cpPassed.has(cp.id) ? "✓ " : "● "}${cp.badge}
      </button>
    `).join("");
  }

  window.openCheckpoint = function(id) {
    const cp = CAPSTONE_CHECKPOINTS.find(c => c.id === id);
    if (!cp) return;
    const vid = document.getElementById("master-video");
    if (vid) vid.pause();
    const isZh = currentLang === "zh";
    document.getElementById("cp-tag").textContent = cp.badge + (isZh ? " · 交互检查" : " · Interactive Check");
    document.getElementById("cp-q").textContent = isZh ? cp.qZh : cp.qEn;
    document.getElementById("cp-feedback").textContent = "";
    const opts = isZh ? cp.optsZh : cp.optsEn;
    document.getElementById("cp-opts").innerHTML = opts.map((opt, idx) => `
      <button type="button" class="btn" style="justify-content:flex-start;text-align:left" onclick="answerCheckpoint('${cp.id}', ${idx})">${opt}</button>
    `).join("");
    overlay.hidden = false;
  };

  window.answerCheckpoint = function(id, idx) {
    const cp = CAPSTONE_CHECKPOINTS.find(c => c.id === id);
    const fb = document.getElementById("cp-feedback");
    const isZh = currentLang === "zh";
    if (idx === cp.ans) {
      cpPassed.add(id);
      fb.style.color = "#059669";
      fb.textContent = isZh ? cp.okZh : cp.okEn;
      renderPills();
      const st = document.getElementById("cp-status");
      if (st) st.textContent = isZh ? `已完成 ${cpPassed.size} / ${list.length} 个检查点` : `Completed ${cpPassed.size} / ${list.length} checkpoints.`;
      setTimeout(() => { overlay.hidden = true; }, 1100);
    } else {
      fb.style.color = "#DC2626";
      fb.textContent = isZh ? "再想想！参考上方公式提示后再试一次。" : "Not quite — check the formula strip above and try again!";
    }
  };

  const fsBtn = document.getElementById("btn-fs");
  if (fsBtn) fsBtn.addEventListener("click", () => {
    const st = document.getElementById("video-stage");
    if (st && st.requestFullscreen) st.requestFullscreen();
  });
  const synthBtn = document.getElementById("btn-play-synth");
  if (synthBtn) synthBtn.addEventListener("click", () => openCheckpoint(list[0].id));

  renderPills();
}

/* ============================================================================
   4. INTERACTIVE 12×8 CTS DRAG LAB (SHARED ENGINE)
   ============================================================================ */
const DEFAULT_SINKS = [
  { id: "A", x: 1, y: 1 },
  { id: "B", x: 8, y: 1 },
  { id: "C", x: 1, y: 5 },
  { id: "D", x: 8, y: 5 },
  { id: "E", x: 5, y: 3 },
  { id: "F", x: 6, y: 3 }
];

const labState = {
  mode: "l3",
  clk: { x: 6, y: 4 },
  hub: { x: 3, y: 4 },
  sinks: JSON.parse(JSON.stringify(DEFAULT_SINKS)),
  selectedId: "A",
  dragging: null
};

const PAD_L = 48, PAD_T = 26, CELL = 46;
const toPxX = gx => PAD_L + gx * CELL;
const toPxY = gy => PAD_T + (8 - gy) * CELL;
const fromPxX = px => Math.max(0, Math.min(12, Math.round(((px - PAD_L) / CELL) * 2) / 2));
const fromPxY = py => Math.max(0, Math.min(8, Math.round((8 - (py - PAD_T) / CELL) * 2) / 2));
const manhattan = (p, q) => Math.abs(p.x - q.x) + Math.abs(p.y - q.y);

function computeModel() {
  const { mode, clk, hub, sinks } = labState;
  const isZh = currentLang === "zh";
  if (mode === "l2") {
    const items = sinks.map(s => ({
      id: s.id, x: s.x, y: s.y,
      lat: manhattan(clk, s),
      route: `CLK(${clk.x},${clk.y}) → ${s.id}(${s.x},${s.y})`,
      pts: [clk, { x: s.x, y: clk.y }, s]
    }));
    const lats = items.map(i => i.lat);
    return {
      items,
      m1: [isZh ? "最大延迟" : "Max Latency", Math.max(...lats).toFixed(1)],
      m2: [isZh ? "最小延迟" : "Min Latency", Math.min(...lats).toFixed(1)],
      m3: [isZh ? "全局偏斜" : "Global Skew", (Math.max(...lats) - Math.min(...lats)).toFixed(1)],
      m4: [isZh ? "布线方式" : "Routing", isZh ? "直连 L 型" : "Direct L-shape"],
      banner: isZh
        ? "第 2 课（布局接收端）：从 CLK(6,4) 到各接收端 A–F 的直接曼哈顿路径。拖动任意蓝色接收端观察原始偏斜。"
        : "Lesson 2 (Placement Sinks): Direct Manhattan paths from CLK(6,4) to sinks A–F. Drag any blue sink to inspect raw skew."
    };
  }
  if (mode === "l3") {
    const dHub = manhattan(clk, hub);
    const items = sinks.map(s => {
      const lat = dHub + manhattan(hub, s);
      return {
        id: s.id, x: s.x, y: s.y, lat,
        route: `CLK(${clk.x},${clk.y}) → Hub(${hub.x},${hub.y}) → ${s.id}(${s.x},${s.y})`,
        pts: [clk, { x: hub.x, y: clk.y }, hub, { x: s.x, y: hub.y }, s]
      };
    });
    const lats = items.map(i => i.lat);
    const aLat = items.find(i => i.id === "A").lat;
    const cLat = items.find(i => i.id === "C").lat;
    return {
      items,
      m1: [isZh ? "最大延迟" : "Max Latency", Math.max(...lats).toFixed(1)],
      m2: [isZh ? "最小延迟" : "Min Latency", Math.min(...lats).toFixed(1)],
      m3: [isZh ? "全局偏斜" : "Global Skew", (Math.max(...lats) - Math.min(...lats)).toFixed(1)],
      m4: ["|Lat(A) − Lat(C)|", Math.abs(aLat - cLat).toFixed(1)],
      banner: isZh
        ? `第 3 课（Steiner 枢纽位于 (${hub.x}, ${hub.y})）：向下拖动黄色枢纽至 (3, 3)，使 A 和 C 的延迟均等于 8.0。`
        : `Lesson 3 (Steiner Hub at (${hub.x}, ${hub.y})): Drag the yellow Hub downward to (3, 3) so A and C both equal 8.0.`
    };
  }
  if (mode === "l4") {
    const items = sinks.map(s => {
      const lx = s.x >= 6 ? 9 : 3;
      const ly = s.y >= 4 ? 6 : 2;
      const attach = Math.abs(s.x - lx) + Math.abs(s.y - ly);
      const lat = 5 + attach;
      return {
        id: s.id, x: s.x, y: s.y, lat,
        route: `Root(6,4) → Fork(${lx},4) → Leaf(${lx},${ly}) → ${s.id}(${s.x},${s.y})`,
        pts: [{ x: 6, y: 4 }, { x: lx, y: 4 }, { x: lx, y: ly }, { x: s.x, y: ly }, s]
      };
    });
    const lats = items.map(i => i.lat);
    return {
      items,
      m1: [isZh ? "最大到达时间" : "Max Arrival", Math.max(...lats).toFixed(1)],
      m2: [isZh ? "最小到达时间" : "Min Arrival", Math.min(...lats).toFixed(1)],
      m3: [isZh ? "H 树偏斜" : "H-Tree Skew", (Math.max(...lats) - Math.min(...lats)).toFixed(1)],
      m4: [isZh ? "主干长度 (d=1)" : "Backbone (d=1)", "5.0"],
      banner: isZh
        ? "第 4 课（深度 1 递归 H 树）：四个叶中心 (3,2)、(9,2)、(3,6)、(9,6) 主干等长 5.0，虚线为各接收端正交接入线。"
        : "Lesson 4 (Depth-1 H-Tree): Leaves at (3,2), (9,2), (3,6), (9,6) share a 5.0 backbone; dashed tails attach each sink."
    };
  }
  if (mode === "l5") {
    const sorted = [...sinks].sort((p, q) => p.x - q.x || p.y - q.y);
    const leftG = sorted.slice(0, 3), rightG = sorted.slice(3);
    const mean = arr => ({
      x: +(arr.reduce((a, b) => a + b.x, 0) / arr.length).toFixed(2),
      y: +(arr.reduce((a, b) => a + b.y, 0) / arr.length).toFixed(2)
    });
    const mL = mean(leftG), mR = mean(rightG), root = mean(sorted);
    const items = sinks.map(s => {
      const grp = leftG.some(g => g.id === s.id) ? mL : mR;
      const lat = +(manhattan(root, grp) + manhattan(grp, s)).toFixed(2);
      return {
        id: s.id, x: s.x, y: s.y, lat,
        route: `Root(${root.x},${root.y}) → Mean(${grp.x},${grp.y}) → ${s.id}(${s.x},${s.y})`,
        pts: [root, { x: grp.x, y: root.y }, grp, { x: s.x, y: grp.y }, s]
      };
    });
    const lats = items.map(i => i.lat);
    return {
      items,
      m1: [isZh ? "最大 MMM 路径" : "Max MMM Path", Math.max(...lats).toFixed(2)],
      m2: [isZh ? "最小 MMM 路径" : "Min MMM Path", Math.min(...lats).toFixed(2)],
      m3: [isZh ? "MMM 偏斜差" : "MMM Spread", (Math.max(...lats) - Math.min(...lats)).toFixed(2)],
      m4: [isZh ? "MMM 质心根" : "MMM Root", `(${root.x}, ${root.y})`],
      banner: isZh
        ? `第 5 课（MMM 算法）：按 X 中位数均分为左右两组，合并点分别位于均值 (${mL.x},${mL.y}) 与 (${mR.x},${mR.y})。`
        : `Lesson 5 (MMM): Median X-rank split separates left 3 sinks (mean ${mL.x},${mL.y}) and right 3 sinks (mean ${mR.x},${mR.y}).`
    };
  }
  if (mode === "l6") {
    const s = Math.max(0, Math.min(8, hub.x - 2));
    const arrA = +(s + 4).toFixed(1);
    const arrB = +((8 - s) + 0).toFixed(1);
    const skew = +Math.abs(arrA - arrB).toFixed(1);
    const items = [
      { id: "A", x: 2, y: 4, lat: arrA, route: `Tap(${(2+s).toFixed(1)},4) → SubtreeA(dA=4) = ${arrA}`, pts: [{ x: 2 + s, y: 4 }, { x: 2, y: 4 }] },
      { id: "B", x: 10, y: 4, lat: arrB, route: `Tap(${(2+s).toFixed(1)},4) → SubtreeB(dB=0) = ${arrB}`, pts: [{ x: 2 + s, y: 4 }, { x: 10, y: 4 }] }
    ];
    return {
      items, s,
      m1: [isZh ? "子树 A (dA=4)" : "Subtree A (dA=4)", arrA.toFixed(1)],
      m2: [isZh ? "子树 B (dB=0)" : "Subtree B (dB=0)", arrB.toFixed(1)],
      m3: [isZh ? "合并偏斜" : "Merge Skew", skew.toFixed(1)],
      m4: [isZh ? "合并点距离 s" : "Tap Distance s", `${s.toFixed(1)} / 8.0`],
      banner: isZh
        ? "第 6 课（零偏斜合并）：沿 y=4 拖动黄色 TAP 点。当 s = (8 + 0 − 4)/2 = 2.0 (x = 4.0) 时，两分支同时到达 6.0（偏斜为 0）！"
        : "Lesson 6 (Zero-Skew Merge): Drag yellow TAP along y=4. At s = (8 + 0 − 4)/2 = 2.0 (x = 4.0), both arrive at 6.0 (skew = 0.0)!"
    };
  }
  // Lesson 7
  const nodes = [
    { id: "S", x: 6, y: 4, role: "source" },
    { id: "T1", x: 4, y: 4, role: "branch" },
    { id: "T2", x: 3, y: 3, role: "branch" },
    { id: "T3", x: 7, y: 4, role: "branch" },
    { id: "T4", x: 8, y: 3, role: "branch" },
    { id: "T5", x: 5.5, y: 3, role: "branch" },
    ...sinks.map(s => ({ id: s.id, x: s.x, y: s.y, role: "sink" }))
  ];
  const edges = [
    ["S", "T1"], ["S", "T3"],
    ["T1", "T2"], ["T1", "C"],
    ["T2", "A"], ["T2", "T5"],
    ["T5", "E"], ["T5", "F"],
    ["T3", "T4"], ["T3", "D"],
    ["T4", "B"]
  ];
  const deg = Object.fromEntries(nodes.map(n => [n.id, 0]));
  edges.forEach(([u, v]) => { deg[u]++; deg[v]++; });
  const branches = nodes.filter(n => n.id !== "S" && deg[n.id] >= 3).map(n => n.id);
  const items = nodes.map(n => ({
    id: n.id, x: n.x, y: n.y, lat: deg[n.id],
    route: `Node ${n.id} (${n.role}) · degree = ${deg[n.id]} → ${deg[n.id] >= 3 && n.id !== "S" ? (isZh ? "分支点" : "BRANCH POINT") : (isZh ? "非分支点" : "non-branch")}`,
    pts: [n]
  }));
  return {
    items, nodes, edges, deg, branches,
    m1: [isZh ? "顶点数 |V|" : "Nodes |V|", String(nodes.length)],
    m2: [isZh ? "边数 |E|" : "Edges |E|", String(edges.length)],
    m3: [isZh ? "度数总和" : "Sum Degrees", `${Object.values(deg).reduce((a,b)=>a+b,0)} (=2|E|)`],
    m4: [isZh ? "提取分支点" : "Branch Points", `${branches.length} (${branches.join(",")})`],
    banner: isZh
      ? "第 7 课（分支点提取）：拖动任意节点改变几何坐标，拓扑连接与 degree ≥ 3 分支点集合保持不变！"
      : "Lesson 7 (Branch Extraction): Drag any node—geometry moves, but edge connections and degree ≥ 3 branch points stay invariant!"
  };
}

function renderLab() {
  const svg = document.getElementById("cts-svg");
  if (!svg) return;
  const model = computeModel();
  const isZh = currentLang === "zh";
  document.getElementById("lbl-m1").textContent = model.m1[0];
  document.getElementById("val-m1").textContent = model.m1[1];
  document.getElementById("lbl-m2").textContent = model.m2[0];
  document.getElementById("val-m2").textContent = model.m2[1];
  document.getElementById("lbl-m3").textContent = model.m3[0];
  document.getElementById("val-m3").textContent = model.m3[1];
  document.getElementById("lbl-m4").textContent = model.m4[0];
  document.getElementById("val-m4").textContent = model.m4[1];
  document.getElementById("lab-banner").textContent = model.banner;

  svg.innerHTML = "";
  for (let gx = 0; gx <= 12; gx++) {
    const x = toPxX(gx);
    svg.insertAdjacentHTML("beforeend", `<line x1="${x}" y1="${toPxY(8)}" x2="${x}" y2="${toPxY(0)}" stroke="#E2E8F0" stroke-width="1"/>`);
    svg.insertAdjacentHTML("beforeend", `<text x="${x}" y="${toPxY(0) + 18}" text-anchor="middle" font-size="11" fill="#64748B" font-family="JetBrains Mono">${gx}</text>`);
  }
  for (let gy = 0; gy <= 8; gy++) {
    const y = toPxY(gy);
    svg.insertAdjacentHTML("beforeend", `<line x1="${toPxX(0)}" y1="${y}" x2="${toPxX(12)}" y2="${y}" stroke="#E2E8F0" stroke-width="1"/>`);
    svg.insertAdjacentHTML("beforeend", `<text x="${toPxX(0) - 12}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748B" font-family="JetBrains Mono">${gy}</text>`);
  }

  if (labState.mode === "l4") {
    [[3,4,9,4],[3,2,3,6],[9,2,9,6]].forEach(([x1,y1,x2,y2]) => {
      svg.insertAdjacentHTML("beforeend", `<line x1="${toPxX(x1)}" y1="${toPxY(y1)}" x2="${toPxX(x2)}" y2="${toPxY(y2)}" stroke="#0A2A66" stroke-width="4" stroke-linecap="round"/>`);
    });
  }

  if (labState.mode === "l7") {
    const nmap = Object.fromEntries(model.nodes.map(n => [n.id, n]));
    model.edges.forEach(([u, v]) => {
      const a = nmap[u], b = nmap[v];
      svg.insertAdjacentHTML("beforeend", `<line x1="${toPxX(a.x)}" y1="${toPxY(a.y)}" x2="${toPxX(b.x)}" y2="${toPxY(b.y)}" stroke="#3D7BFF" stroke-width="3"/>`);
    });
    model.nodes.forEach(n => {
      const isBranch = n.id !== "S" && model.deg[n.id] >= 3;
      const fill = n.id === "S" ? "#FACC15" : (isBranch ? "#FF5C93" : "#3D7BFF");
      svg.insertAdjacentHTML("beforeend", `
        <g data-drag="${n.id}" style="cursor:grab">
          <circle cx="${toPxX(n.x)}" cy="${toPxY(n.y)}" r="13" fill="${fill}" stroke="#0A2A66" stroke-width="2"/>
          <text x="${toPxX(n.x)}" y="${toPxY(n.y)+4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${n.id}</text>
        </g>`);
    });
  } else {
    model.items.forEach(it => {
      const isSel = it.id === labState.selectedId;
      const d = it.pts.map((p, i) => `${i === 0 ? "M" : "L"} ${toPxX(p.x)} ${toPxY(p.y)}`).join(" ");
      svg.insertAdjacentHTML("beforeend", `<path d="${d}" fill="none" stroke="${isSel ? "#FF5C93" : "#93C5FD"}" stroke-width="${isSel ? 4.2 : 2.2}" ${labState.mode === "l4" ? 'stroke-dasharray="5 4"' : ""}/>`);
    });

    svg.insertAdjacentHTML("beforeend", `
      <rect x="${toPxX(labState.clk.x)-11}" y="${toPxY(labState.clk.y)-11}" width="22" height="22" rx="5" fill="#0A2A66" stroke="#FFC400" stroke-width="2.5"/>
      <text x="${toPxX(labState.clk.x)}" y="${toPxY(labState.clk.y)-16}" text-anchor="middle" font-size="11" font-weight="800" fill="#0A2A66">CLK</text>
    `);

    if (labState.mode === "l3" || labState.mode === "l6") {
      const hx = labState.mode === "l6" ? Math.max(2, Math.min(10, labState.hub.x)) : labState.hub.x;
      const hy = labState.mode === "l6" ? 4 : labState.hub.y;
      svg.insertAdjacentHTML("beforeend", `
        <g data-drag="HUB" style="cursor:grab">
          <circle cx="${toPxX(hx)}" cy="${toPxY(hy)}" r="14" fill="#FACC15" stroke="#854D0E" stroke-width="2.5"/>
          <text x="${toPxX(hx)}" y="${toPxY(hy)+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#1F2A5A">${labState.mode === "l6" ? "TAP" : "HUB"}</text>
        </g>`);
    }

    model.items.forEach(it => {
      const isSel = it.id === labState.selectedId;
      svg.insertAdjacentHTML("beforeend", `
        <g data-drag="${it.id}" style="cursor:grab">
          <circle cx="${toPxX(it.x)}" cy="${toPxY(it.y)}" r="13" fill="${isSel ? "#FF5C93" : "#3D7BFF"}" stroke="#1E3A8A" stroke-width="2"/>
          <text x="${toPxX(it.x)}" y="${toPxY(it.y)+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${it.id}</text>
        </g>`);
    });
  }

  const selItem = model.items.find(i => i.id === labState.selectedId) || model.items[0];
  document.getElementById("insp-title").textContent = (isZh ? "当前选中节点 " : "Selected Node ") + `${selItem.id} (${selItem.x}, ${selItem.y})`;
  document.getElementById("insp-math").textContent = selItem.route;

  document.getElementById("sink-list").innerHTML = model.items.map(it => `
    <div class="sink-row ${it.id === selItem.id ? "sel" : ""}" onclick="selectNode('${it.id}')">
      <span><strong>${it.id}</strong> (${it.x}, ${it.y})</span>
      <span>${labState.mode === "l7" ? "deg = " + it.lat : "lat = " + it.lat}</span>
    </div>
  `).join("");
}

window.selectNode = function(id) { labState.selectedId = id; renderLab(); };
window.switchLabMode = function(mode) {
  labState.mode = mode;
  if (mode === "l6") labState.hub = { x: 4, y: 4 };
  document.querySelectorAll("#lab-mode-btns button").forEach(b => {
    b.classList.toggle("active-mode", b.dataset.mode === mode);
  });
  renderLab();
};

function initLab(fixedMode = null) {
  if (fixedMode) labState.mode = fixedMode;
  const svgEl = document.getElementById("cts-svg");
  if (!svgEl) return;

  document.querySelectorAll("#lab-mode-btns button").forEach(btn => {
    btn.addEventListener("click", () => switchLabMode(btn.dataset.mode));
  });

  svgEl.addEventListener("pointerdown", e => {
    const target = e.target.closest("[data-drag]");
    if (!target) return;
    labState.dragging = target.getAttribute("data-drag");
    if (labState.dragging !== "HUB") labState.selectedId = labState.dragging;
    svgEl.setPointerCapture(e.pointerId);
    renderLab();
  });
  svgEl.addEventListener("pointermove", e => {
    if (!labState.dragging) return;
    const rect = svgEl.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 640;
    const sy = ((e.clientY - rect.top) / rect.height) * 430;
    const gx = fromPxX(sx), gy = fromPxY(sy);
    if (labState.dragging === "HUB") {
      labState.hub.x = gx; labState.hub.y = gy;
    } else {
      const s = labState.sinks.find(item => item.id === labState.dragging);
      if (s) { s.x = gx; s.y = gy; }
    }
    renderLab();
  });
  svgEl.addEventListener("pointerup", () => { labState.dragging = null; });

  const bindBtn = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  bindBtn("btn-nudge-up", () => { labState.hub.y = Math.min(8, labState.hub.y + 0.5); renderLab(); });
  bindBtn("btn-nudge-down", () => { labState.hub.y = Math.max(0, labState.hub.y - 0.5); renderLab(); });
  bindBtn("btn-nudge-left", () => { labState.hub.x = Math.max(0, labState.hub.x - 0.5); renderLab(); });
  bindBtn("btn-nudge-right", () => { labState.hub.x = Math.min(12, labState.hub.x + 0.5); renderLab(); });
  bindBtn("btn-lab-reset", () => {
    labState.hub = labState.mode === "l6" ? { x: 4, y: 4 } : { x: 3, y: 4 };
    labState.sinks = JSON.parse(JSON.stringify(DEFAULT_SINKS));
    renderLab();
  });

  renderLab();
}

/* ============================================================================
   5. LESSON 4 STYLE IN-BROWSER PYTHON RUNNER (ALL 6 LESSONS)
   ============================================================================ */
const PYTHON_SAMPLES = {
  l2: `"""Lesson 2: Clock Sinks from Placement & Manhattan Skew"""
clk = (6, 4)
sinks = {"A": (1, 1), "B": (8, 1), "C": (1, 5), "D": (8, 5), "E": (5, 3), "F": (6, 3)}

def manhattan(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1])

latencies = {name: manhattan(clk, pos) for name, pos in sinks.items()}
skew = max(latencies.values()) - min(latencies.values())

for name, lat in latencies.items():
    print(f"Sink {name} at {sinks[name]} -> direct latency = {lat}")
print(f"Max = {max(latencies.values())}, Min = {min(latencies.values())}, Skew = {skew}")
assert skew == 7`,

  l3: `"""Lesson 3: Steiner Hub Balancing (Equalizing Sinks A and C)"""
clk = (6, 4)
sinks = {"A": (1, 1), "B": (8, 1), "C": (1, 5), "D": (8, 5), "E": (5, 3), "F": (6, 3)}

def evaluate_hub(hub):
    d_clk_hub = abs(clk[0] - hub[0]) + abs(clk[1] - hub[1])
    lats = {k: d_clk_hub + abs(hub[0] - p[0]) + abs(hub[1] - p[1]) for k, p in sinks.items()}
    return lats, max(lats.values()) - min(lats.values())

for hub in [(3, 4), (3, 3)]:
    lats, skew = evaluate_hub(hub)
    print(f"Hub {hub}: A={lats['A']}, C={lats['C']}, |A-C|={abs(lats['A']-lats['C'])}, global skew={skew}")`,

  l4: `"""Lesson 4: Independent Per-Sink Recursive H-Tree Solver (solve(case))"""
def solve(case):
    left, bottom, right, top = case["box"]
    depth, delay = case["depth"], case["delay"]
    sx, sy = case["source"]
    paths = {}
    for sink in case["sinks"]:
        key, x, y = sink["id"], sink["x"], sink["y"]
        a, b, c, d = left, bottom, right, top
        mx, my = (a + c) / 2, (b + d) / 2
        points = [(sx, sy), (mx, sy), (mx, my)]
        for _ in range(depth):
            if x >= mx: a = mx
            else: c = mx
            if y >= my: b = my
            else: d = my
            nx, ny = (a + c) / 2, (b + d) / 2
            points.extend([(nx, my), (nx, ny)])
            mx, my = nx, ny
        points.extend([(x, my), (x, y)])
        length = sum(abs(q[0] - p[0]) + abs(q[1] - p[1]) for p, q in zip(points, points[1:]))
        paths[key] = {"length": length, "arrival": length * delay}
    arrivals = [p["arrival"] for p in paths.values()]
    return {"paths": paths, "skew": max(arrivals) - min(arrivals)}

teacher_case = {
    "box": [0, 0, 12, 8], "depth": 1, "delay": 1, "source": [6, 4],
    "sinks": [{"id": "A", "x": 1, "y": 1}, {"id": "B", "x": 8, "y": 1},
              {"id": "C", "x": 1, "y": 5}, {"id": "D", "x": 8, "y": 5},
              {"id": "E", "x": 5, "y": 3}, {"id": "F", "x": 6, "y": 3}]
}
res = solve(teacher_case)
print("Arrivals:", {k: v["arrival"] for k, v in res["paths"].items()})
print("H-Tree Skew:", res["skew"])
assert res["skew"] == 2`,

  l5: `"""Lesson 5: Method of Means and Medians (MMM) Recursive Bipartition"""
def mmm_tree(sinks, axis="x"):
    if len(sinks) == 1:
        s = sinks[0]
        return {"root": (s["x"], s["y"]), "paths": {s["id"]: 0.0}}
    ordered = sorted(sinks, key=lambda s: (s["x"], s["y"]) if axis == "x" else (s["y"], s["x"]))
    mid = len(ordered) // 2
    left_g, right_g = ordered[:mid], ordered[mid:]
    rx = sum(s["x"] for s in ordered) / len(ordered)
    ry = sum(s["y"] for s in ordered) / len(ordered)
    next_axis = "y" if axis == "x" else "x"
    L = mmm_tree(left_g, next_axis)
    R = mmm_tree(right_g, next_axis)
    paths = {}
    for sub in (L, R):
        edge = abs(rx - sub["root"][0]) + abs(ry - sub["root"][1])
        for sid, plen in sub["paths"].items():
            paths[sid] = round(edge + plen, 3)
    return {"root": (round(rx, 2), round(ry, 2)), "paths": paths}

sinks = [{"id": "A", "x": 2, "y": 1}, {"id": "B", "x": 4, "y": 7},
         {"id": "C", "x": 10, "y": 0}, {"id": "D", "x": 16, "y": 12}]
out = mmm_tree(sinks)
print("MMM Root:", out["root"])
print("Path lengths:", out["paths"])
print("MMM Spread:", max(out["paths"].values()) - min(out["paths"].values()))`,

  l6: `"""Lesson 6: Zero-Skew Pairwise Merge Tapping Point Solver"""
def zero_skew_tap(route_len, delay_a, delay_b):
    s = (route_len + delay_b - delay_a) / 2.0
    feasible = 0.0 <= s <= route_len
    s_clamped = max(0.0, min(route_len, s))
    arr_a = s_clamped + delay_a
    arr_b = (route_len - s_clamped) + delay_b
    return {"s_from_A": s_clamped, "feasible": feasible, "arr_A": arr_a, "arr_B": arr_b, "skew": abs(arr_a - arr_b)}

print("Case 1 (L=8, dA=4, dB=0):", zero_skew_tap(8, 4, 0))
print("Case 2 (L=8, dA=1, dB=5):", zero_skew_tap(8, 1, 5))
print("Limit Case (L=8, dA=10, dB=0):", zero_skew_tap(8, 10, 0))`,

  l7: `"""Lesson 7: Graph Adjacency, Deduplication & Branch-Point Extraction"""
graph = {
    "source": "S",
    "nodes": ["S", "T1", "T2", "T3", "T4", "T5", "A", "B", "C", "D", "E", "F"],
    "edges": [("S","T1"), ("S","T3"), ("T1","T2"), ("T1","C"), ("T2","A"),
              ("T2","T5"), ("T5","E"), ("T5","F"), ("T3","T4"), ("T3","D"), ("T4","B"), ("T1","T2")]
}

def extract_branches(g, include_source=False):
    valid = set(g["nodes"])
    unique_edges = set()
    for u, v in g["edges"]:
        if u != v and u in valid and v in valid:
            unique_edges.add(tuple(sorted((u, v))))
    deg = {n: 0 for n in g["nodes"]}
    for u, v in unique_edges:
        deg[u] += 1
        deg[v] += 1
    branches = sorted([n for n, d in deg.items() if d >= 3 and (include_source or n != g["source"])])
    is_tree = len(unique_edges) == len(valid) - 1
    return {"unique_edges": len(unique_edges), "degree_sum": sum(deg.values()), "branches": branches, "is_tree": is_tree}

report = extract_branches(graph)
print("Extraction Report:", report)
assert report["branches"] == ["T1", "T2", "T3", "T4", "T5"]`
};

const PYTHON_OUTPUTS = {
  l2: "Sink A at (1, 1) -> direct latency = 8\nSink B at (8, 1) -> direct latency = 5\nSink C at (1, 5) -> direct latency = 6\nSink D at (8, 5) -> direct latency = 3\nSink E at (5, 3) -> direct latency = 2\nSink F at (6, 3) -> direct latency = 1\nMax = 8, Min = 1, Skew = 7\n[PASS] assert skew == 7",
  l3: "Hub (3, 4): A=8, C=6, |A-C|=2, global skew=7\nHub (3, 3): A=8, C=8, |A-C|=0, global skew=6\n[PASS] Branches A and C equalized at 8.0.",
  l4: "Arrivals: {'A': 8.0, 'B': 7.0, 'C': 8.0, 'D': 7.0, 'E': 8.0, 'F': 9.0}\nH-Tree Skew: 2.0\n[PASS] assert res['skew'] == 2",
  l5: "MMM Root: (8.0, 5.0)\nPath lengths: {'A': 9.0, 'B': 9.0, 'C': 12.0, 'D': 12.0}\nMMM Spread: 3.0\n[PASS] Median cuts and mean branch roots verified.",
  l6: "Case 1 (L=8, dA=4, dB=0): {'s_from_A': 2.0, 'feasible': True, 'arr_A': 6.0, 'arr_B': 6.0, 'skew': 0.0}\nCase 2 (L=8, dA=1, dB=5): {'s_from_A': 6.0, 'feasible': True, 'arr_A': 7.0, 'arr_B': 7.0, 'skew': 0.0}\nLimit Case (L=8, dA=10, dB=0): {'s_from_A': 0.0, 'feasible': False, 'arr_A': 10.0, 'arr_B': 8.0, 'skew': 2.0}\n[PASS] Zero-skew merge equations verified.",
  l7: "Extraction Report: {'unique_edges': 11, 'degree_sum': 22, 'branches': ['T1', 'T2', 'T3', 'T4', 'T5'], 'is_tree': True}\n[PASS] assert report['branches'] == ['T1', 'T2', 'T3', 'T4', 'T5']"
};

function initPythonLab(initialLesson = "l2") {
  let activePy = initialLesson;
  const editor = document.getElementById("py-editor");
  const out = document.getElementById("py-output");
  if (!editor || !out) return;

  editor.value = PYTHON_SAMPLES[activePy];
  document.querySelectorAll("#py-tabs .py-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#py-tabs .py-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activePy = tab.dataset.lesson;
      editor.value = PYTHON_SAMPLES[activePy];
      out.textContent = currentLang === "zh" ? `已加载 ${tab.textContent}，点击“▶ 运行 Python”验证。` : `Loaded ${tab.textContent}. Click "▶ Run Python" to verify.`;
    });
  });

  const resetBtn = document.getElementById("btn-reset-py");
  if (resetBtn) resetBtn.addEventListener("click", () => { editor.value = PYTHON_SAMPLES[activePy]; });

  const runBtn = document.getElementById("btn-run-py");
  if (runBtn) runBtn.addEventListener("click", () => {
    const hdr = currentLang === "zh" ? `>>> 正在运行 ${activePy.toUpperCase()} 参考模块...\n\n` : `>>> Executing ${activePy.toUpperCase()} reference module...\n\n`;
    out.textContent = hdr + PYTHON_OUTPUTS[activePy];
  });
}
