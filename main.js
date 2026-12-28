// Subtle cursor radial spotlight (desktop pointer only)
const spotlight = document.getElementById('spotlight');
window.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  spotlight.style.setProperty('--mx', `${e.clientX}px`);
  spotlight.style.setProperty('--my', `${e.clientY}px`);
}, { passive: true });

// Scroll-spy for left sidebar Table of Contents
const tocLinks = document.querySelectorAll('.toc-link');
const sections = document.querySelectorAll('main .section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.getAttribute('id');
    tocLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-20% 0px -65% 0px' });
sections.forEach((sec) => observer.observe(sec));

// Project category filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projCards = document.querySelectorAll('.proj-card');
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    projCards.forEach((card) => {
      card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
    });
  });
});

// Clean ZH / EN bilingual toggle
const I18N = {
  zh: {
    status: 'Open to Collaboration',
    role: 'AI Full-Stack & Inference Infra Engineer',
    bio: '专注大模型单卡极限推理、高可用 GPU/WAF 基础设施与本地优先 AI 系统工程。Google 开源安全生态活跃贡献者，《伊甸》互动世界引擎作者。',
    nav_overview: '01 / 概览与核心指标',
    nav_exp: '02 / 工作与教育经历',
    nav_proj: '03 / 代表作品与工程实践',
    nav_oss: '04 / Google 开源贡献',
    nav_skills: '05 / 技术栈矩阵',
    sec_overview: '核心工程指标',
    lead: '兼具 <b>AI 基础设施（单卡 256K 大模型调优、多节点 GPU/WAF 高可用）</b> 与 <b>全栈产品交付（Go 微服务中台、Rust/Tauri 桌面引擎、Next.js 与 3D 数字孪生）</b> 的双栖工程师。坚持生产变更可灰度、可回滚与数据可验证。',
    m1: '单卡 RTX 4090 跑通 35B MoE（23.9/24 GB · GPQA 82.5%）',
    m2: 'Google 5 个官方安全/Agent 仓库活跃贡献 · v2.8.1 已发版',
    m3: '从 0 到 1 主导 Go 企业运营中台交付提交数',
    m4: '5 台 GPU 节点与生产站点 Nginx + OWASP WAF 高可用守护',
    sec_exp: '工作与教育经历',
    sec_proj: '代表作品与工程实践',
    sec_oss: 'Google 开源安全与 Agent 生态贡献',
    sec_skills: '技术栈矩阵',
    f_all: '全部', f_ai: 'AI / 引擎', f_fs: '全栈 / 中台', f_infra: '推理 / 运维',
    more_repos: '更多公开仓库',
    oss_desc: '已签署并通过 Google CLA 认证，围绕 OSV 供应链安全、构建溯源与 ADK-Go Agent 框架持续提交上游修复。',
    sk_ai: '大模型推理与 AI 工程',
    sk_be: '后端与桌面系统',
    sk_fe: '前端与 3D 可视化',
    sk_infra: 'GPU 集群与安全运维',
  },
  en: {
    status: 'Open to Collaboration',
    role: 'AI Full-Stack & Inference Infra Engineer',
    bio: 'Building single-GPU 256K LLM inference pipelines, high-availability GPU/WAF infrastructure, and local-first AI systems. Active contributor across Google open-source security & ADK-Go.',
    nav_overview: '01 / Overview & Metrics',
    nav_exp: '02 / Experience & Education',
    nav_proj: '03 / Selected Works',
    nav_oss: '04 / Google Open Source',
    nav_skills: '05 / Technical Stack',
    sec_overview: 'Engineering Highlights',
    lead: 'Hybrid <b>AI Infrastructure Engineer</b> (single-GPU 256K LLM serving, multi-node GPU/WAF HA) and <b>Full-Stack Systems Builder</b> (Go microservices, Rust/Tauri desktop engines, Next.js & 3D digital twins).',
    m1: '35B MoE served on 1× RTX 4090 (23.9/24 GB VRAM · 82.5% GPQA)',
    m2: 'Active patches across 5 Google OSS repos · osv-scanner v2.8.1 shipped',
    m3: 'Commits leading a 0-to-1 Go enterprise operations platform',
    m4: 'Production endpoints & 5 GPU nodes guarded by Nginx + OWASP WAF',
    sec_exp: 'Experience & Education',
    sec_proj: 'Selected Works',
    sec_oss: 'Google Open-Source Contributions',
    sec_skills: 'Technical Stack',
    f_all: 'All', f_ai: 'AI & Engine', f_fs: 'Full-Stack', f_infra: 'Infra',
    more_repos: 'More Public Repositories',
    oss_desc: 'Google CLA signed & verified. Contributing upstream fixes across OSV vulnerability scanning, build provenance, and ADK-Go.',
    sk_ai: 'LLM Inference & AI Engineering',
    sk_be: 'Backend & Desktop Systems',
    sk_fe: 'Frontend & 3D Visualization',
    sk_infra: 'GPU Clusters & Security Ops',
  },
};

let lang = 'zh';
const langBtn = document.getElementById('langToggle');
langBtn.addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
});
