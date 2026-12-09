export type Lang = "zh" | "en";

type IconName = "workflow" | "satellite" | "database" | "sparkles";

export type Copy = {
  nav: {
    work: string;
    focus: string;
    stack: string;
    contact: string;
    menu: string;
    language: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    panelLabel: string;
    panelStatus: string;
    panelHint: string;
    meta: Array<{ icon: "mail" | "focus" | "github"; label: string; value: string }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    viewRepo: string;
    privateLabel: string;
    routeLabel: string;
    items: Array<{
      name: string;
      href?: string;
      status: string;
      description: string;
      route: Array<{ title: string; text: string }>;
      meta: string;
      bullets: string[];
      private: boolean;
    }>;
  };
  focus: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{ icon: IconName; title: string; text: string }>;
  };
  stack: {
    eyebrow: string;
    title: string;
    intro: string;
    tabs: Array<{ id: string; label: string; tools: string[] }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    github: string;
    email: string;
    copy: string;
    copied: string;
    available: string;
  };
  footer: {
    note: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const copies: Record<Lang, Copy> = {
  zh: {
    nav: {
      work: "项目",
      focus: "方向",
      stack: "技术栈",
      contact: "联系",
      menu: "打开菜单",
      language: "切换到英文",
      theme: "切换主题",
      themeLight: "浅色",
      themeDark: "深色",
      themeSystem: "跟随系统",
    },
    hero: {
      badge: "AI 研究工具 · 多智能体 · 高光谱图像",
      title: "Kyabia / STEYZJ",
      subtitle:
        "把机器学习实验、多智能体流程和遥感研究，组织成更清晰、可复现、可迭代的工具系统。",
      primary: "查看项目",
      secondary: "GitHub 主页",
      panelLabel: "Research canvas",
      panelStatus: "interactive",
      panelHint: "移动指针推开粒子，点击换个形状",
      meta: [
        { icon: "focus", label: "方向", value: "高光谱分类 · 多智能体" },
        { icon: "mail", label: "邮箱", value: "kyabia@nwafu.edu.cn" },
        { icon: "github", label: "GitHub", value: "@STEYZJ" },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "项目与平台",
      intro: "公开仓库与私有项目的概览；需要代码可以来信。",
      viewRepo: "打开仓库",
      privateLabel: "私有仓库 · 可应要求开放",
      routeLabel: "技术路线",
      items: [
        {
          name: "Mamba_test",
          status: "模型原型",
          description:
            "基于 Mamba 的高光谱分类原型，在 WHU-Hi-HanChuan 上串联 PCA、SLIC、滑窗采样与 Mamba 主干。",
          route: [
            { title: "数据与降维", text: "WHU-Hi-HanChuan 立方体，PCA 保留主成分。" },
            { title: "超像素与采样", text: "SLIC 自适应窗口分割 + 重叠滑窗采样。" },
            { title: "双支路嵌入", text: "光谱与空间分别做位置嵌入。" },
            { title: "双向 SSM 编码", text: "多尺度双向 Mamba；无 CUDA 退化为简化 SSM。" },
            { title: "融合与分类", text: "动态空谱融合 + GAP→MLP，输出 OA/AA/Kappa 与 FLOPs。" },
          ],
          meta: "Python · PyTorch · mamba-ssm",
          bullets: ["双向 Mamba 编码器", "动态空谱融合", "SLIC · PCA 预处理"],
          private: true,
        },
        {
          name: "HIS_test",
          status: "研究设计",
          description:
            "有向关系与边界感知的高光谱分类研究：在固定 5×5 微 patch 网格上检验方向、距离、扫描连续性与边界门控。",
          route: [
            { title: "Token 化", text: "中心微 patch 组成 5×5 网格，p=7/9/11，步长 1。" },
            { title: "关系先验", text: "八方向、距离与 Raster/Snake/Spiral 扫描偏置。" },
            { title: "边界门控", text: "原始光谱角驱动局部软边界门控。" },
            { title: "消融框架", text: "四个系数 {0, 0.5, 1} 驱动 A0–A5 消融。" },
            { title: "评估协议", text: "IP/PU/SA 固定中心坐标，支持域不重叠。" },
          ],
          meta: "Research · PyTorch · HSI",
          bullets: ["关系注意力", "扫描关系先验", "A0–A5 消融"],
          private: true,
        },
        {
          name: "FISH",
          status: "智慧渔业平台",
          description:
            "智慧渔业平台，整合鱼情桌面端、Hermes Agent、算法服务与离线语音识别。",
          route: [
            { title: "平台入口", text: "fish-desk-v2 桌面端与后端（8080/8888）。" },
            { title: "Agent 层", text: "Hermes Agent Web UI（8648）、CLI 与 Studio。" },
            { title: "算法层", text: "算法 API（18086）起 GPU 容器；双目引擎（18085）。" },
            { title: "语音层", text: "FunASR 离线 STT（18090）本地转写。" },
            { title: "运维层", text: "统一脚本托管 10 个 systemd 服务开机自启。" },
          ],
          meta: "Hermes Agent · FunASR · Docker",
          bullets: ["Agent Web UI", "离线 STT", "统一运维脚本"],
          private: true,
        },
        {
          name: "HISplatform",
          href: "https://github.com/STEYZJ/HISplatform",
          status: "实验平台",
          description:
            "本地优先的高光谱分类实验平台，覆盖入库、切分、训练、指标追踪、对比与论文知识库。",
          route: [
            { title: "数据入库", text: "扫描或上传 .mat/.npy/.npz/.tif，自动识别立方体与 GT。" },
            { title: "切分与指纹", text: "多种切分方式，.npz 持久化 + 内容哈希复用。" },
            { title: "训练调度", text: "tmux 会话训练；队列、GPU 选择、取消重试；6+19 模型。" },
            { title: "指标与产物", text: "OA/AA/Kappa、F1、混淆矩阵、checkpoint 与分类图。" },
            { title: "对比与知识", text: "2–8 次运行对比导出；论文库、知识图谱、OCRA。" },
          ],
          meta: "FastAPI · React 19 · SQLite · MinIO",
          bullets: ["25 个模型适配", "论文知识图谱", "OCRA 智能体"],
          private: false,
        },
      ],
    },
    focus: {
      eyebrow: "Current direction",
      title: "研究方向",
      intro: "目前主要投入的三个方向，彼此在实验工具链上汇合。",
      items: [
        {
          icon: "workflow",
          title: "多智能体实验流程",
          text: "把实验拆成可观察的计划、执行、评估步骤，让研究过程更容易复盘。",
        },
        {
          icon: "satellite",
          title: "遥感与高光谱图像",
          text: "围绕高光谱图像分类任务，探索模型、数据与实验框架的结合方式。",
        },
        {
          icon: "database",
          title: "可复现实验工具链",
          text: "关注配置、日志、结果与代码之间的关系，减少研究中的隐性状态。",
        },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "工具与主题",
      intro: "日常使用的语言、研究工具和系统组件。",
      tabs: [
        { id: "languages", label: "语言", tools: ["Python", "TypeScript", "SQL", "Bash"] },
        {
          id: "research",
          label: "研究",
          tools: [
            "PyTorch",
            "Machine Learning",
            "Hyperspectral Imaging",
            "Remote Sensing",
            "Multi-Agent Systems",
          ],
        },
        {
          id: "systems",
          label: "系统",
          tools: ["FastAPI", "RAG", "Qdrant", "Obsidian", "Research Automation", "Git"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "从 GitHub 开始",
      text: "项目、代码和研究记录都会优先沉淀在 GitHub。想聊研究工具或合作，直接来信。",
      github: "访问 GitHub",
      email: "写邮件",
      copy: "复制邮箱",
      copied: "邮箱已复制",
      available: "开放交流",
    },
    footer: {
      note: "用 shadcn/ui 与 Bencho 组件搭建。",
      links: [
        { label: "项目", href: "#work" },
        { label: "HISplatform", href: "https://github.com/STEYZJ/HISplatform" },
        { label: "邮箱", href: "mailto:kyabia@nwafu.edu.cn" },
      ],
    },
  },
  en: {
    nav: {
      work: "Work",
      focus: "Focus",
      stack: "Stack",
      contact: "Contact",
      menu: "Open menu",
      language: "Switch to Chinese",
      theme: "Toggle theme",
      themeLight: "Light",
      themeDark: "Dark",
      themeSystem: "System",
    },
    hero: {
      badge: "AI research tooling · multi-agent · hyperspectral",
      title: "Kyabia / STEYZJ",
      subtitle:
        "I build research-oriented systems that make machine learning experiments, agent workflows, and remote sensing work easier to inspect and reproduce.",
      primary: "View projects",
      secondary: "GitHub profile",
      panelLabel: "Research canvas",
      panelStatus: "interactive",
      panelHint: "Move the pointer to push the dots, press to change shape",
      meta: [
        { icon: "focus", label: "Focus", value: "HSI classification · agents" },
        { icon: "mail", label: "Email", value: "kyabia@nwafu.edu.cn" },
        { icon: "github", label: "GitHub", value: "@STEYZJ" },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Projects and platforms",
      intro: "Public repositories and private project overviews; code is available on request.",
      viewRepo: "Open repository",
      privateLabel: "Private repository · available on request",
      routeLabel: "Technical route",
      items: [
        {
          name: "Mamba_test",
          status: "Model prototype",
          description:
            "A Mamba-based HSI prototype chaining PCA, SLIC, sliding windows and a Mamba backbone on WHU-Hi-HanChuan.",
          route: [
            { title: "Data & reduction", text: "WHU-Hi-HanChuan cube reduced with PCA." },
            { title: "Superpixels & sampling", text: "SLIC segmentation with adaptive windows and overlapping sampling." },
            { title: "Dual-branch embedding", text: "Spectral and spatial positional embeddings." },
            { title: "Bidirectional SSM", text: "Multi-scale bidirectional Mamba; simplified SSM fallback on CPU." },
            { title: "Fusion & head", text: "Dynamic spatial-spectral fusion, GAP→MLP head, OA/AA/Kappa and FLOPs." },
          ],
          meta: "Python · PyTorch · mamba-ssm",
          bullets: ["bidirectional Mamba", "spatial-spectral fusion", "SLIC · PCA preprocessing"],
          private: true,
        },
        {
          name: "HIS_test",
          status: "Research design",
          description:
            "Directed relation- and boundary-aware HSI classification on a fixed 5×5 micro-patch grid, testing direction, distance, scans and boundary gating.",
          route: [
            { title: "Tokenisation", text: "Centre micro-patches form a 5×5 grid with p=7/9/11 and stride 1." },
            { title: "Relation priors", text: "Direction, distance and raster/snake/spiral continuity biases." },
            { title: "Boundary gating", text: "Raw spectral angles drive a local soft boundary gate." },
            { title: "Ablation frame", text: "Four relation coefficients in {0, 0.5, 1} drive A0-A5 ablations." },
            { title: "Evaluation", text: "IP/PU/SA with fixed centres and disjoint support domains." },
          ],
          meta: "Research · PyTorch · HSI",
          bullets: ["relation attention", "scan priors", "A0-A5 ablations"],
          private: true,
        },
        {
          name: "FISH",
          status: "Smart fishery platform",
          description:
            "A smart fishery platform uniting the fish-desk app, Hermes Agent, algorithm services and offline speech recognition.",
          route: [
            { title: "Platform entry", text: "Legacy fish-desk desktop app and backend (8080/8888)." },
            { title: "Agent layer", text: "Hermes Agent web UI (8648), CLI and Studio." },
            { title: "Algorithm layer", text: "Algorithm API (18086) launches GPU containers; stereo engine (18085)." },
            { title: "Speech layer", text: "Offline FunASR STT (18090) transcribes locally." },
            { title: "Operations", text: "Unified scripts manage 10 user systemd services." },
          ],
          meta: "Hermes Agent · FunASR · Docker",
          bullets: ["agent web UI", "offline STT", "unified ops scripts"],
          private: true,
        },
        {
          name: "HISplatform",
          href: "https://github.com/STEYZJ/HISplatform",
          status: "Experiment platform",
          description:
            "A local-first HSI platform covering ingestion, splits, training, metrics, run comparison and a paper knowledge base.",
          route: [
            { title: "Ingestion", text: "Scan or upload .mat/.npy/.npz/.tif; cubes and GT detected automatically." },
            { title: "Splits & fingerprints", text: "Multiple split modes, persisted as .npz and reused by content hash." },
            { title: "Training scheduler", text: "tmux training with queueing, GPU choice and retry; 6 + 19 models." },
            { title: "Metrics & artifacts", text: "OA/AA/Kappa, F1, confusion matrices, checkpoints, maps and SSE logs." },
            { title: "Compare & knowledge", text: "Compare 2-8 runs and export; paper library, knowledge graph, OCRA." },
          ],
          meta: "FastAPI · React 19 · SQLite · MinIO",
          bullets: ["25 model adapters", "paper knowledge graph", "OCRA agent"],
          private: false,
        },
      ],
    },
    focus: {
      eyebrow: "Current direction",
      title: "Research focus",
      intro: "Three directions that meet in the same experiment tooling.",
      items: [
        {
          icon: "workflow",
          title: "Multi-agent experiment flow",
          text: "Breaking research into visible planning, execution, and evaluation loops.",
        },
        {
          icon: "satellite",
          title: "Remote sensing and HSI",
          text: "Exploring how models, data, and tooling meet in hyperspectral classification.",
        },
        {
          icon: "database",
          title: "Reproducible research tooling",
          text: "Keeping configuration, logs, results, and code connected without hidden state.",
        },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Tools and topics",
      intro: "The languages, research tools, and system pieces I use day to day.",
      tabs: [
        { id: "languages", label: "Languages", tools: ["Python", "TypeScript", "SQL", "Bash"] },
        {
          id: "research",
          label: "Research",
          tools: [
            "PyTorch",
            "Machine Learning",
            "Hyperspectral Imaging",
            "Remote Sensing",
            "Multi-Agent Systems",
          ],
        },
        {
          id: "systems",
          label: "Systems",
          tools: ["FastAPI", "RAG", "Qdrant", "Obsidian", "Research Automation", "Git"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Start from GitHub",
      text: "Projects, code, and research notes live on GitHub first. For anything about research tooling or collaboration, write to me.",
      github: "Visit GitHub",
      email: "Send email",
      copy: "Copy email",
      copied: "Email copied",
      available: "Open to chat",
    },
    footer: {
      note: "Built with shadcn/ui and Bencho components.",
      links: [
        { label: "项目", href: "#work" },
        { label: "HISplatform", href: "https://github.com/STEYZJ/HISplatform" },
        { label: "邮箱", href: "mailto:kyabia@nwafu.edu.cn" },
      ],
    },
  },
};

export const email = "kyabia@nwafu.edu.cn";
export const githubUrl = "https://github.com/STEYZJ";
