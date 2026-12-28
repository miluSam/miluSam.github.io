import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// ============================================================================
// 1. PROJECT DOSSIERS (REAL MILUSAM REPOS & GOOGLE OSS ACHIEVEMENTS)
// ============================================================================
const PROJECTS = [
  {
    id: 'eden',
    kicker: 'FLAGSHIP',
    year: '2026',
    title: 'EDEN',
    sub: '伊甸 — 本地优先、事件溯源驱动的桌面端互动叙事世界模拟器',
    accent: '#f43f5e',
    accentHex: 0xf43f5e,
    secondaryHex: 0xc084fc,
    rimIntensity: 5.5,
    cameraPos: [0.3, 2.35, 8.8],
    cameraLook: [0.15, 2.55, 0],
    tagline: '基于 Tauri 2 + Rust + React + SQLite 构建的确定性世界引擎：本地引擎掌握世界事实与规则裁定，大语言模型在严格边界内负责角色演绎与世界共创。',
    points: [
      '事件溯源与时间线分支快照（WorldStateCheckpoint），支持多分支平行推演与零剧透事实隔离。',
      '操作系统级 getrandom 真随机掷骰 + ClampPolicy C1–C10 硬约束钳制，杜绝大模型凭空篡改数值。',
      '双层幕后导演（确定性 NPC 日程/局势钟 + 轻量 AI 防软锁反演沙箱）与 7 大零负担插拔题材模块。',
      '支持 .yidian 世界种子包导入导出，以及将本地 TXT / EPUB 小说自动拆解为可游玩世界。',
    ],
    pills: ['Rust', 'Tauri 2', 'React', 'TypeScript', 'SQLite', 'Event Sourcing', 'LLM'],
    links: [
      { label: 'miluSam/generic-simulator (伊甸源码)', badge: 'GITHUB REPO ↗', url: 'https://github.com/miluSam/generic-simulator' },
      { label: 'miluSam/epub-toolkit (EPUB 解析工具链)', badge: 'COMPANION ↗', url: 'https://github.com/miluSam/epub-toolkit' },
    ],
  },
  {
    id: 'nexusops',
    kicker: 'ENTERPRISE',
    year: '2026',
    title: 'NEXUSOPS',
    sub: '企业级多系统运营中台 · CRM / PMS / ERP / 排班 / Keycloak SSO',
    accent: '#38bdf8',
    accentHex: 0x38bdf8,
    secondaryHex: 0x22d3ee,
    rimIntensity: 5.2,
    cameraPos: [-2.4, 2.7, 8.5],
    cameraLook: [0.1, 2.45, 0],
    tagline: '基于 Go 四层架构 + PostgreSQL + Vue 3 + Keycloak OIDC 构建的多业务协同中台，覆盖客户流转、项目执行、内部审批、排班工单与统一身份认证。',
    points: [
      'CRM / PMS / ERP / 排班 / 需求工单五大核心微服务，三级数据权限隔离与不可篡改推进时间轴。',
      '异步持久化 Excel 模板导入任务中心（整批校验、错误定位、服务重启恢复）与流式导出。',
      'Keycloak OIDC 统一单点登录控制台 + OCR 票据识别 / PDF 渲染 / CUPS 网络打印微服务集群。',
      '配套 5 台 GPU 节点与 44+ 生产端点的 Nginx + ModSecurity WAF、Keepalived 与 etcd 高可用防线。',
    ],
    pills: ['Go', 'PostgreSQL', 'Vue 3', 'Keycloak SSO', 'Docker', 'ModSecurity WAF', 'etcd'],
    links: [
      { label: 'miluSam/enterprise-ops-platform', badge: 'GITHUB REPO ↗', url: 'https://github.com/miluSam/enterprise-ops-platform' },
      { label: 'miluSam/point-sys (Next.js + Prisma 会员订单)', badge: 'FULLSTACK ↗', url: 'https://github.com/miluSam/point-sys' },
    ],
  },
  {
    id: 'google-oss',
    kicker: 'DA.SEC-NODE',
    year: '8 PRs',
    title: 'GOOGLE OSS',
    sub: 'Google 开源安全与 Agent 生态贡献 · osv-scanner v2.8.1 已发版',
    accent: '#34d399',
    accentHex: 0x34d399,
    secondaryHex: 0xf43f5e,
    rimIntensity: 5.0,
    cameraPos: [2.6, 2.1, 8.4],
    cameraLook: [0.0, 2.5, 0],
    tagline: '持续向 Google 官方网安与 AI Agent 开源仓库提交高密度核心修复，已完成 Google CLA 认证并在 5 个上游仓库形成持续贡献。',
    points: [
      'google/osv-scanner #3396（已随 v2.8.1 正式发布）：定位并推动修复多 --exclude 规则拼接时的正则语法泄漏。',
      'google/adk-go #3121 & #3237：聚合流式推理 OTel 输出消息；归一化 Windows 下 BigQuery 内嵌描述 CRLF 行尾。',
      'google/osv-scalibr #2806 & #2807（14/14 CI 全绿）：修复 osrelease 单引号切片越界 panic 与 SPDX 嵌套括号解析。',
      'google/oss-rebuild #2137 & #2138 + gemini-cli-extensions/security #185 & #186：Debian PGP、JAR UTF-8 折行与 Prototype Pollution 审计 Skill。',
    ],
    pills: ['Google CLA ✓', 'ADK-Go', 'OSV-Scanner v2.8.1', 'OSV-SCALIBR', 'OSS-Rebuild', 'Gemini Security'],
    links: [
      { label: 'google/adk-go #3121 · #3237', badge: 'OPEN PRs ↗', url: 'https://github.com/google/adk-go/pull/3121' },
      { label: 'google/osv-scalibr #2806 · #2807', badge: '14/14 CI ↗', url: 'https://github.com/google/osv-scalibr/pull/2806' },
      { label: 'google/oss-rebuild #2137 · #2138', badge: 'OPEN PRs ↗', url: 'https://github.com/google/oss-rebuild/pull/2137' },
      { label: 'google/osv-scanner #3396', badge: 'SHIPPED v2.8.1 ↗', url: 'https://github.com/google/osv-scanner/issues/3396' },
    ],
  },
  {
    id: 'lycoreco',
    kicker: 'PORTAL & LAB',
    year: '256K LLM',
    title: 'LYCORECO',
    sub: 'Bilingual Corporate CMS · 单卡 256K 推理 · 全栈工具与 AI 实验室',
    accent: '#fbbf24',
    accentHex: 0xf43f5e,
    secondaryHex: 0x38bdf8,
    rimIntensity: 5.8,
    cameraPos: [0.0, 3.2, 8.9],
    cameraLook: [0.0, 2.55, 0],
    tagline: '「やりたいこと最優先！」— 将前沿视觉交互、单卡 256K 大模型极致显存榨取与高颜值全栈应用融为一体的个人工程实验场。',
    points: [
      'Bilingual Corporate CMS：Next.js App Router 中英双语站点、HTML5 Canvas 粒子引擎与零外部数据库 SQLite 后台。',
      '单卡 256K 上下文推理：在 1× RTX 4090（23.9/24GB VRAM）上以混合 4/8-bit GGUF + 投机采样跑通 35B MoE（82.5% GPQA Diamond）。',
      'AI 与工具生态：medical-image-ai（医疗影像 AI 分析）、ImageObfuscationTool（Flask 图片混淆）、desktop-organizer（C# WPF）。',
    ],
    pills: ['Next.js 16', 'Canvas', 'llama.cpp', 'CUDA 12.8', '35B MoE @ 256K', 'Python', 'C# WPF'],
    links: [
      { label: 'miluSam/bilingual-corporate-cms', badge: 'GITHUB REPO ↗', url: 'https://github.com/miluSam/bilingual-corporate-cms' },
      { label: 'miluSam/medical-image-ai', badge: 'AI LAB ↗', url: 'https://github.com/miluSam/medical-image-ai' },
      { label: 'miluSam/ImageObfuscationTool', badge: 'TOOLKIT ↗', url: 'https://github.com/miluSam/ImageObfuscationTool' },
      { label: '返回 GitHub 个人主页 (miluSam)', badge: 'PROFILE ↗', url: 'https://github.com/miluSam' },
    ],
  },
];

const ABOUT_DOSSIER = {
  kicker: 'PROFILE // BOANG ZHAO',
  title: 'Boang Zhao · miluSam',
  tagline: 'AI 全栈开发 & AI Infra 推理运维工程师 · Google Developer Program 成员 · 《莉可丽丝》主题开源极客。专注把硬核系统架构、大模型推理优化与高密度视觉体验做到极致。',
  points: [
    'AI Inference & Agents：单卡 RTX 4090 极限 256K 上下文 35B MoE 推理部署、MCP Server、事件溯源游戏引擎（伊甸）。',
    'Security & Open Source：Google 开源网安生态活跃贡献者（osv-scanner v2.8.1 已发版，adk-go / osv-scalibr / oss-rebuild / gemini-security 共 8 个全绿 PR）。',
    'Cloud & Full-Stack：Go 四层企业中台（840+ 提交）、Next.js / Vue 3 / Rust Tauri 2、Nginx + ModSecurity WAF 与多 GPU 节点集群运维。',
  ],
  pills: ['Go', 'Rust', 'TypeScript', 'Python', 'Three.js / WebGL', 'llama.cpp', 'PostgreSQL', 'Docker CDI'],
  links: [
    { label: 'GitHub 主页 · github.com/miluSam', badge: 'GITHUB ↗', url: 'https://github.com/miluSam' },
    { label: '联系邮箱 · zbazba666@gmail.com', badge: 'EMAIL ↗', url: 'mailto:zbazba666@gmail.com' },
  ],
};

// ============================================================================
// 2. PROCEDURAL PBR BRUTALIST CONCRETE & WET STONE TEXTURE SYNTHESIS
// ============================================================================
function createConcreteTextures() {
  const size = 512;
  const albedoC = document.createElement('canvas');
  const bumpC = document.createElement('canvas');
  albedoC.width = bumpC.width = size;
  albedoC.height = bumpC.height = size;
  const ac = albedoC.getContext('2d');
  const bc = bumpC.getContext('2d');

  // Base weathered architectural concrete (clearly visible under moody skylight!)
  ac.fillStyle = '#4e5562';
  ac.fillRect(0, 0, size, size);
  bc.fillStyle = '#808080';
  bc.fillRect(0, 0, size, size);

  // Fine mineral grain + rain moisture streaks
  let seed = 9187;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  for (let i = 0; i < 6500; i++) {
    const x = rnd() * size, y = rnd() * size;
    const w = 1 + rnd() * 3.5, h = 1 + rnd() * 3.5;
    const v = Math.floor(58 + rnd() * 48);
    ac.fillStyle = `rgba(${v},${v + 3},${v + 8},0.34)`;
    ac.fillRect(x, y, w, h);
    const bv = Math.floor(90 + rnd() * 75);
    bc.fillStyle = `rgba(${bv},${bv},${bv},0.35)`;
    bc.fillRect(x, y, w, h);
  }

  // Vertical rain-weathering dark stains
  for (let i = 0; i < 60; i++) {
    const x = rnd() * size;
    const w = 5 + rnd() * 20;
    const grad = ac.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, 'rgba(14,18,26,0.48)');
    grad.addColorStop(0.55, 'rgba(20,24,34,0.18)');
    grad.addColorStop(1, 'rgba(12,16,22,0.38)');
    ac.fillStyle = grad;
    ac.fillRect(x, 0, w, size);
  }

  // Brutalist formwork panel joints + tie-rod holes
  ac.strokeStyle = 'rgba(4,6,10,0.68)';
  ac.lineWidth = 2;
  bc.strokeStyle = 'rgba(20,20,20,0.85)';
  bc.lineWidth = 3;
  for (let y = 128; y < size; y += 128) {
    ac.beginPath(); ac.moveTo(0, y); ac.lineTo(size, y); ac.stroke();
    bc.beginPath(); bc.moveTo(0, y); bc.lineTo(size, y); bc.stroke();
  }
  for (let x = 256; x < size; x += 256) {
    ac.beginPath(); ac.moveTo(x, 0); ac.lineTo(x, size); ac.stroke();
    bc.beginPath(); bc.moveTo(x, 0); bc.lineTo(x, size); bc.stroke();
  }
  for (let y = 64; y < size; y += 128) {
    for (let x = 64; x < size; x += 128) {
      ac.fillStyle = 'rgba(5,7,11,0.75)';
      ac.beginPath(); ac.arc(x, y, 3.2, 0, Math.PI * 2); ac.fill();
      bc.fillStyle = '#151515';
      bc.beginPath(); bc.arc(x, y, 4, 0, Math.PI * 2); bc.fill();
    }
  }

  const map = new THREE.CanvasTexture(albedoC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  [map, bumpMap].forEach(t => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// ============================================================================
// 3. THREE.JS WEBGL2 RENDERER, SCENE, LIGHTING & POST-PROCESSING
// ============================================================================
const isMobile = window.innerWidth <= 820;
const canvas = document.getElementById('webgl');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !isMobile,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a10);
scene.fog = new THREE.FogExp2(0x080c14, 0.022);

const camera = new THREE.PerspectiveCamera(
  isMobile ? 54 : 42,
  window.innerWidth / window.innerHeight,
  0.1,
  90
);
camera.position.set(0.3, 2.35, isMobile ? 11.4 : 8.8);

// Post-Processing: RenderPass -> UnrealBloomPass -> Cinema Lens Pass (Grain + Vignette + Micro CA)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.46,  // crisp cinema bloom without blowing out
  0.48,  // radius
  0.62   // threshold: only emissive highlights bloom!
);
composer.addPass(bloomPass);

const CinemaShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uCA: { value: 0.0014 },
    uVignette: { value: 0.42 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uCA;
    uniform float uVignette;
    varying vec2 vUv;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir);
      vec2 offset = dir * dist * uCA * 2.2;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);
      // Subtle film grain
      float grain = (hash(vUv * 800.0 + fract(uTime)) - 0.5) * 0.028;
      col += grain;
      // Cinema vignette
      col *= smoothstep(0.95, 0.25, dist * (0.95 + uVignette));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
const cinemaPass = new ShaderPass(CinemaShader);
composer.addPass(cinemaPass);

// ============================================================================
// 4. LIGHTING RIG (BRUTALIST SKYLIGHT + WARM ARCHITECTURAL UPLIGHTS + RIM LIGHTS)
// ============================================================================
scene.add(new THREE.HemisphereLight(0xb5d0f2, 0x222834, 1.25));

// Crisp directional moonlight key light raking across brutalist columns & voxel facets
const keyLight = new THREE.DirectionalLight(0xcbe0ff, 2.1);
keyLight.position.set(-5.5, 11.5, 7.5);
scene.add(keyLight);

// Cool moonlight skylight pouring through ceiling coffer
const skyLight = new THREE.SpotLight(0xa8ccff, 90, 32, Math.PI * 0.44, 0.72, 1.2);
skyLight.position.set(0, 10.5, 0.6);
skyLight.target.position.set(0, 0, 0);
scene.add(skyLight, skyLight.target);

// Dynamic project-colored rim lights (Chisato Crimson / Takina Sapphire / Emerald / Gold)
const rimLightA = new THREE.PointLight(0xf43f5e, 14, 22, 1.3);
rimLightA.position.set(-4.6, 3.6, 2.8);
scene.add(rimLightA);

const rimLightB = new THREE.PointLight(0x38bdf8, 14, 22, 1.3);
rimLightB.position.set(4.6, 2.9, -2.4);
scene.add(rimLightB);

// Warm architectural column wall-wash uplights (grazing the concrete pillars softly)
const warmPositions = [
  [-5.8, 1.2, -5.6], [5.8, 1.2, -5.6],
  [-5.8, 1.2, 4.2],  [5.8, 1.2, 4.2],
  [0, 1.8, -8.5],
];
warmPositions.forEach(([x, y, z]) => {
  const pl = new THREE.PointLight(0xffbe82, 8.5, 14, 1.5);
  pl.position.set(x, y, z);
  scene.add(pl);
});

// ============================================================================
// 5. DENSE BRUTALIST RAIN-DRENCHED 3D ARCHITECTURAL COURTYARD
// ============================================================================
const { map: concreteMap, bumpMap: concreteBump } = createConcreteTextures();

const concreteMat = new THREE.MeshStandardMaterial({
  map: concreteMap,
  bumpMap: concreteBump,
  bumpScale: 0.04,
  roughness: 0.78,
  metalness: 0.14,
});

const wetConcreteMat = new THREE.MeshStandardMaterial({
  map: concreteMap,
  bumpMap: concreteBump,
  bumpScale: 0.025,
  roughness: 0.24,
  metalness: 0.38,
});

const darkSteelMat = new THREE.MeshStandardMaterial({
  color: 0x0b0e14,
  roughness: 0.35,
  metalness: 0.85,
});

const archGroup = new THREE.Group();
scene.add(archGroup);

// Outer courtyard wet concrete deck (with sunken square basin in center)
const outerFloor = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), wetConcreteMat);
outerFloor.rotation.x = -Math.PI / 2;
outerFloor.position.y = -0.02;
archGroup.add(outerFloor);

// Stepped square courtyard basin rim (like Brice Lab's sunken water pit)
function addBasinStep(size, height, y) {
  const outer = new THREE.Shape();
  const h = size / 2;
  outer.moveTo(-h, -h); outer.lineTo(h, -h); outer.lineTo(h, h); outer.lineTo(-h, h); outer.closePath();
  const hole = new THREE.Path();
  const ih = h - 0.55;
  hole.moveTo(-ih, -ih); hole.lineTo(ih, -ih); hole.lineTo(ih, ih); hole.lineTo(-ih, ih); hole.closePath();
  outer.holes.push(hole);
  const geom = new THREE.ExtrudeGeometry(outer, { depth: height, bevelEnabled: false });
  geom.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geom, concreteMat);
  mesh.position.y = y;
  archGroup.add(mesh);
}
addBasinStep(7.8, 0.14, 0.14);
addBasinStep(9.0, 0.22, 0.22);

// REAL-TIME PLANAR MIRROR REFLECTOR inside the central sunken rain basin!
const reflector = new Reflector(new THREE.PlaneGeometry(6.7, 6.7), {
  clipBias: 0.003,
  textureWidth: isMobile ? 512 : 1024,
  textureHeight: isMobile ? 512 : 1024,
  color: 0x3b485c,
});
reflector.rotation.x = -Math.PI / 2;
reflector.position.y = 0.015;
archGroup.add(reflector);

// Animated GLSL Rain-Ripple Water Sheen layered just above the planar reflector
const waterRippleMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: {
    uTime: { value: 0 },
    uAccent: { value: new THREE.Color(0xf43f5e) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uAccent;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      vec2 p = vUv * 8.0;
      vec2 id = floor(p);
      vec2 gv = fract(p) - 0.5;
      float t = fract(uTime * 0.65 + hash(id) * 6.28);
      float d = length(gv);
      float ring = smoothstep(0.03, 0.0, abs(d - t * 0.48)) * (1.0 - t);
      float centerGlow = exp(-length(vUv - 0.5) * 3.4);
      vec3 col = mix(vec3(0.45, 0.65, 0.9), uAccent, 0.45) * (ring * 0.75 + centerGlow * 0.16);
      float alpha = 0.22 + ring * 0.35;
      gl_FragColor = vec4(col, alpha);
    }
  `,
});
const waterOverlay = new THREE.Mesh(new THREE.PlaneGeometry(6.7, 6.7), waterRippleMat);
waterOverlay.rotation.x = -Math.PI / 2;
waterOverlay.position.y = 0.025;
archGroup.add(waterOverlay);

// 8 Monumental Brutalist Columns + Subtle Architectural Edge Accents
const pillarCoords = [
  [-6.8, -6.2], [-6.8, 0.0], [-6.8, 6.2],
  [ 6.8, -6.2], [ 6.8, 0.0], [ 6.8, 6.2],
  [-2.6, -9.2], [ 2.6, -9.2],
];
const pillarGeom = new THREE.BoxGeometry(1.15, 11.5, 1.15);
const pillarEdgeGeom = new THREE.EdgesGeometry(pillarGeom);
const archWireMat = new THREE.LineBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0 });
const baseGlowMat = new THREE.MeshBasicMaterial({ color: 0x9b724a }); // warm subdued trim (no giant orange blob!)
pillarCoords.forEach(([x, z]) => {
  const col = new THREE.Mesh(pillarGeom, concreteMat);
  col.position.set(x, 5.75, z);
  archGroup.add(col);

  const edge = new THREE.LineSegments(pillarEdgeGeom, archWireMat);
  edge.position.set(x, 5.75, z);
  archGroup.add(edge);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.45, 1.42), darkSteelMat);
  plinth.position.set(x, 0.225, z);
  archGroup.add(plinth);

  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.045, 1.22), baseGlowMat);
  strip.position.set(x, 0.46, z);
  archGroup.add(strip);
});

// Two-Story Brutalist Perimeter Gallery Walls & Mezzanine Balconies
const backWall = new THREE.Mesh(new THREE.BoxGeometry(28, 12.5, 1.2), concreteMat);
backWall.position.set(0, 6.2, -11.5);
archGroup.add(backWall);

// Recessed vertical architectural light slits in back wall (creates huge depth!)
const slitMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
for (let sx = -8; sx <= 8; sx += 4) {
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 8.5), slitMat);
  slit.position.set(sx, 5.0, -10.88);
  archGroup.add(slit);
}

// Left & Right Mezzanine Beams & Upper Gallery Floors
[-8.8, 8.8].forEach(x => {
  const sideWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 12.5, 26), concreteMat);
  sideWall.position.set(x, 6.2, -1);
  archGroup.add(sideWall);

  const balcony = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.55, 22), concreteMat);
  balcony.position.set(x > 0 ? x - 1.8 : x + 1.8, 4.6, -1);
  archGroup.add(balcony);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.9, 22), darkSteelMat);
  rail.position.set(x > 0 ? x - 3.5 : x + 3.5, 5.3, -1);
  archGroup.add(rail);
});

// Back Mezzanine Bridge
const backBridge = new THREE.Mesh(new THREE.BoxGeometry(18, 0.6, 3.2), concreteMat);
backBridge.position.set(0, 4.6, -9.8);
archGroup.add(backBridge);

// ICONIC SUSPENDED BRUTALIST SKYLIGHT COFFER SLAB (Brice Lab centerpiece ceiling!)
const cofferGroup = new THREE.Group();
cofferGroup.position.set(0, 6.35, 0);
const slabMain = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.25, 5.6), concreteMat);
cofferGroup.add(slabMain);
const slabEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.64, 1.28, 5.64)), archWireMat);
cofferGroup.add(slabEdge);
const slabTrim = new THREE.Mesh(new THREE.BoxGeometry(5.72, 0.14, 5.72), darkSteelMat);
slabTrim.position.y = -0.58;
cofferGroup.add(slabTrim);

// 256 Glowing Ceiling Rain-Emitter Pinpoints underneath the suspended concrete slab
const pinCount = 256;
const pinGeom = new THREE.BoxGeometry(0.032, 0.032, 0.032);
const pinMat = new THREE.MeshBasicMaterial({ color: 0xe2ecff });
const pinMesh = new THREE.InstancedMesh(pinGeom, pinMat, pinCount);
const dummy = new THREE.Object3D();
let pi = 0;
for (let gx = 0; gx < 16; gx++) {
  for (let gz = 0; gz < 16; gz++) {
    dummy.position.set((gx - 7.5) * 0.31, -0.64, (gz - 7.5) * 0.31);
    dummy.scale.setScalar(0.7 + ((gx * 7 + gz * 13) % 5) * 0.16);
    dummy.updateMatrix();
    pinMesh.setMatrixAt(pi++, dummy.matrix);
  }
}
cofferGroup.add(pinMesh);

// Four slender steel suspension cables rising into the dark roof void
[[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]].forEach(([cx, cz]) => {
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 6.5, 6), darkSteelMat);
  cable.position.set(cx, 3.4, cz);
  cofferGroup.add(cable);
});
archGroup.add(cofferGroup);

// ============================================================================
// 6. VOLUMETRIC SKYLIGHT GOD-RAY SHAFT (CUSTOM GLSL SHADER)
// ============================================================================
const godRayMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0x7aa2e3) },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDir = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      float fresnel = pow(abs(dot(vNormalW, vViewDir)), 1.6);
      float vFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
      float streak = 0.72 + 0.28 * sin(vUv.x * 24.0 + uTime * 0.55) * cos(vUv.y * 8.0 - uTime * 0.9);
      float alpha = fresnel * vFade * streak * 0.22;
      gl_FragColor = vec4(uColor, alpha);
    }
  `,
});
const godRayCone = new THREE.Mesh(
  new THREE.CylinderGeometry(2.3, 3.8, 6.1, 32, 1, true),
  godRayMat
);
godRayCone.position.set(0, 3.05, 0);
scene.add(godRayCone);

// ============================================================================
// 7. GPU RAIN STREAKS (1,500 FALLING 3D RAIN LINES)
// ============================================================================
const RAIN_COUNT = isMobile ? 700 : 1500;
const rainPositions = new Float32Array(RAIN_COUNT * 6);
const rainSpeeds = new Float32Array(RAIN_COUNT);
for (let i = 0; i < RAIN_COUNT; i++) {
  const rx = (Math.random() - 0.5) * 14.5;
  const ry = Math.random() * 8.5;
  const rz = (Math.random() - 0.5) * 14.5;
  const len = 0.26 + Math.random() * 0.28;
  rainPositions[i * 6 + 0] = rx;
  rainPositions[i * 6 + 1] = ry;
  rainPositions[i * 6 + 2] = rz;
  rainPositions[i * 6 + 3] = rx;
  rainPositions[i * 6 + 4] = ry - len;
  rainPositions[i * 6 + 5] = rz;
  rainSpeeds[i] = 7.5 + Math.random() * 5.5;
}
const rainGeom = new THREE.BufferGeometry();
rainGeom.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
const rainMat = new THREE.LineBasicMaterial({
  color: 0xa5c8ff,
  transparent: true,
  opacity: 0.26,
  blending: THREE.AdditiveBlending,
});
const rainLines = new THREE.LineSegments(rainGeom, rainMat);
scene.add(rainLines);

// ============================================================================
// 8. 3,200 INSTANCED 3D VOXEL MONOLITH WITH 4 SCULPTURAL MORPH TARGETS!
// ============================================================================
const VOXEL_COUNT = isMobile ? 1800 : 3200;

// Deterministic PRNG for clean repeatable sculptures
let vSeed = 20261228;
const vRand = () => { vSeed = (vSeed * 16807) % 2147483647; return (vSeed - 1) / 2147483646; };

// Precompute 4 distinct architectural 3D target arrays (positions + scales + color weights)
const targets = [[], [], [], []];

for (let i = 0; i < VOXEL_COUNT; i++) {
  const u = i / VOXEL_COUNT;
  const r1 = vRand(), r2 = vRand(), r3 = vRand();

  // TARGET 0: EDEN — Brice Lab "AEGIS" towering eroded brutalist split voxel monolith
  {
    const y = 0.65 + u * 4.35;
    const taper = 1.0 - Math.abs(u - 0.48) * 0.45;
    const shell = r1 < 0.72 ? 1.0 : 0.45;
    const angle = r2 * Math.PI * 2;
    const radX = (0.28 + r3 * 0.78) * taper * shell;
    const radZ = (0.22 + vRand() * 0.62) * taper * shell;
    // Dramatic architectural eroded strata crevices
    const notch = Math.sin(y * 3.8) * 0.16;
    const x = Math.cos(angle) * radX + notch;
    const z = Math.sin(angle) * radZ;
    // Floating detached dust/debris halo near top/bottom
    const halo = r1 > 0.88 ? 1.55 : 1.0;
    targets[0].push({
      x: x * halo, y, z: z * halo,
      s: r1 > 0.88 ? 0.045 : (0.065 + r3 * 0.085),
      glow: (Math.abs(Math.sin(y * 5.2)) > 0.86 || r1 > 0.9) ? 1.0 : 0.18,
    });
  }

  // TARGET 1: NEXUSOPS — Precision Interlocking 3D Enterprise Microservices Citadel
  {
    const cluster = i % 5; // 1 central core + 4 surrounding towers
    const offsets = [[0, 0], [-1.05, -0.75], [1.05, -0.75], [-1.05, 0.75], [1.05, 0.75]];
    const [ox, oz] = offsets[cluster];
    const maxH = cluster === 0 ? 4.3 : 3.1;
    const gx = Math.floor((r1 - 0.5) * 6) * 0.17;
    const gy = 0.75 + Math.floor(r2 * 18) * (maxH / 18);
    const gz = Math.floor((r3 - 0.5) * 6) * 0.17;
    // Horizontal data bridges connecting clusters
    const isBridge = r1 > 0.88;
    targets[1].push({
      x: isBridge ? (r2 - 0.5) * 2.5 : ox + gx,
      y: isBridge ? 1.8 + Math.floor(r3 * 3) * 0.8 : gy,
      z: isBridge ? (r3 - 0.5) * 1.8 : oz + gz,
      s: isBridge ? 0.055 : (0.085 + (cluster === 0 ? 0.025 : 0)),
      glow: (isBridge || gy > maxH * 0.82) ? 1.0 : 0.22,
    });
  }

  // TARGET 2: GOOGLE OSS — Geodesic Defense Containment Sphere + Inner Crimson Core
  {
    const isCore = u < 0.22;
    const phi = Math.acos(1 - 2 * ((i + 0.5) / VOXEL_COUNT));
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const rad = isCore ? (0.45 + r1 * 0.35) : (1.42 + (r2 < 0.25 ? 0.32 : 0.0));
    targets[2].push({
      x: rad * Math.sin(phi) * Math.cos(theta),
      y: 2.65 + rad * Math.cos(phi),
      z: rad * Math.sin(phi) * Math.sin(theta),
      s: isCore ? 0.075 : (0.068 + r3 * 0.05),
      glow: isCore ? 1.0 : (Math.abs(Math.cos(phi * 4.0)) > 0.85 ? 0.9 : 0.16),
    });
  }

  // TARGET 3: LYCORECO — Crimson Chisato x Sapphire Takina Double-Helix Blooming Vortex
  {
    const strand = i % 2; // 0 = Chisato Crimson, 1 = Takina Sapphire
    const t = u;
    const turns = 3.2 * Math.PI * 2;
    const ang = t * turns + strand * Math.PI;
    const radius = 0.55 + Math.sin(t * Math.PI) * 1.15 + (r1 - 0.5) * 0.38;
    const y = 0.65 + t * 4.25 + (r2 - 0.5) * 0.22;
    targets[3].push({
      x: Math.cos(ang) * radius,
      y,
      z: Math.sin(ang) * radius,
      s: 0.065 + r3 * 0.07,
      glow: r1 > 0.68 ? 1.0 : 0.38,
      strand,
    });
  }
}

// Live voxel state buffers
const curPos = new Float32Array(VOXEL_COUNT * 3);
const curScale = new Float32Array(VOXEL_COUNT);
const curRot = new Float32Array(VOXEL_COUNT * 3);
for (let i = 0; i < VOXEL_COUNT; i++) {
  curPos[i * 3 + 0] = targets[0][i].x;
  curPos[i * 3 + 1] = targets[0][i].y;
  curPos[i * 3 + 2] = targets[0][i].z;
  curScale[i] = targets[0][i].s;
  curRot[i * 3 + 0] = vRand() * Math.PI;
  curRot[i * 3 + 1] = vRand() * Math.PI;
  curRot[i * 3 + 2] = vRand() * Math.PI;
}

// 3 FUNTECH-Style Live Switchable Materials for the Voxel Monolith!
const voxelGeom = new THREE.BoxGeometry(1, 1, 1);

const matPBR = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.32,
  metalness: 0.68,
});

const matWire = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
  transparent: true,
  opacity: 0.85,
});

const matHolo = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: true,
  blending: THREE.NormalBlending,
  uniforms: {
    uTime: { value: 0 },
    uAccent: { value: new THREE.Color(0x38bdf8) },
  },
  vertexShader: `
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      vec4 instPos = instanceMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * instPos;
      vWorldPos = wp.xyz;
      vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
      vViewDir = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uAccent;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      float ndv = clamp(abs(dot(normalize(vNormalW), normalize(vViewDir))), 0.0, 1.0);
      float fresnel = pow(1.0 - ndv, 2.2);
      float scan = smoothstep(0.08, 0.0, abs(fract(vWorldPos.y * 0.55 - uTime * 0.45) - 0.5));
      float microLine = 0.85 + 0.15 * sin(vWorldPos.y * 42.0);
      vec3 baseCol = vec3(0.04, 0.16, 0.28) * microLine;
      vec3 edgeCol = mix(vec3(0.18, 0.78, 1.0), uAccent, 0.35);
      vec3 col = baseCol + edgeCol * (fresnel * 1.15 + scan * 0.95);
      gl_FragColor = vec4(col, 0.86);
    }
  `,
});

const monolithGroup = new THREE.Group();
const voxelMesh = new THREE.InstancedMesh(voxelGeom, matPBR, VOXEL_COUNT);
voxelMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
monolithGroup.add(voxelMesh);

// Inner subtle energy core inside the monolith
const coreOrbMat = new THREE.MeshBasicMaterial({
  color: 0xf43f5e,
  transparent: true,
  opacity: 0.32,
  blending: THREE.AdditiveBlending,
});
const coreOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 1), coreOrbMat);
coreOrb.position.set(0, 2.65, 0);
monolithGroup.add(coreOrb);

scene.add(monolithGroup);

// Color helper for sculptural titanium-slate + neon vein voxel coloring
const tmpColor = new THREE.Color();
const colDark = new THREE.Color(0x647287);
const colA = new THREE.Color();
const colB = new THREE.Color();

function updateVoxelColors(idx) {
  const proj = PROJECTS[idx];
  colA.setHex(proj.accentHex);
  colB.setHex(proj.secondaryHex);
  const tArr = targets[idx];

  for (let i = 0; i < VOXEL_COUNT; i++) {
    const item = tArr[i];
    if (idx === 3) {
      tmpColor.copy(item.strand === 0 ? colA : colB).multiplyScalar(0.58 + item.glow * 0.62);
    } else if (item.glow > 0.78) {
      tmpColor.copy(i % 3 === 0 ? colB : colA).multiplyScalar(1.08);
    } else {
      tmpColor.copy(colDark).lerp(colA, item.glow * 0.32);
    }
    voxelMesh.setColorAt(i, tmpColor);
  }
  if (voxelMesh.instanceColor) voxelMesh.instanceColor.needsUpdate = true;
}
updateVoxelColors(0);

// ============================================================================
// 9. INTERACTION, STATE, SHADER SWITCHING & HUD WIRING
// ============================================================================
let activeIndex = 0;
let activeMode = 'pbr';
let targetYaw = 0, targetPitch = 0, curYaw = 0, curPitch = 0;
let mouseNDC = new THREE.Vector2(0, 0);
let dragging = false, lastX = 0, lastY = 0;
let wheelLock = false;

const calloutPanel = document.getElementById('callout-panel');
const calloutLine = document.getElementById('callout-line');
const calloutAnchor = document.getElementById('callout-anchor');
const calloutRing = document.getElementById('callout-ring');
const scrollThumb = document.getElementById('scroll-thumb');
const coordReadout = document.getElementById('coord-readout');
const clockReadout = document.getElementById('clock-readout');

const cKind = document.getElementById('c-kind');
const cYear = document.getElementById('c-year');
const cTitle = document.getElementById('c-title');
const cSub = document.getElementById('c-sub');

const targetCamPos = new THREE.Vector3(...PROJECTS[0].cameraPos);
const targetCamLook = new THREE.Vector3(...PROJECTS[0].cameraLook);
const curCamPos = camera.position.clone();
const curCamLook = targetCamLook.clone();

function setProject(idx) {
  activeIndex = (idx + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[activeIndex];

  document.documentElement.style.setProperty('--accent', p.accent);
  document.querySelectorAll('.idx-btn').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.idx) === activeIndex);
  });

  // Update vertical scroll rail thumb
  const maxTravel = (isMobile ? 96 : 140) - (isMobile ? 24 : 35);
  scrollThumb.style.transform = `translateY(${(activeIndex / (PROJECTS.length - 1)) * maxTravel}px)`;

  // Smooth callout text transition
  calloutPanel.classList.add('switching');
  setTimeout(() => {
    cKind.textContent = p.kicker;
    cYear.textContent = p.year;
    cTitle.textContent = p.title;
    cSub.textContent = p.sub;
    calloutAnchor.setAttribute('fill', p.accent);
    calloutRing.setAttribute('stroke', p.accent);
    calloutPanel.classList.remove('switching');
  }, 150);

  // Smoothly retarget lights, colors, and camera vantage
  const zScale = isMobile ? 1.32 : 1.0;
  targetCamPos.set(p.cameraPos[0], p.cameraPos[1], p.cameraPos[2] * zScale);
  targetCamLook.set(...p.cameraLook);

  rimLightA.color.setHex(p.accentHex);
  rimLightB.color.setHex(p.secondaryHex);
  coreOrbMat.color.setHex(p.accentHex);
  slitMat.color.setHex(p.secondaryHex);
  waterRippleMat.uniforms.uAccent.value.setHex(p.accentHex);
  matHolo.uniforms.uAccent.value.setHex(p.accentHex);
  updateVoxelColors(activeIndex);
}

function setShaderMode(mode) {
  activeMode = mode;
  document.querySelectorAll('.shader-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  document.body.classList.toggle('mode-wire', mode === 'wire');

  if (mode === 'pbr') {
    voxelMesh.material = matPBR;
    archWireMat.opacity = 0.0;
    reflector.visible = true;
    bloomPass.strength = 0.46;
    bloomPass.threshold = 0.62;
    cinemaPass.uniforms.uCA.value = 0.0014;
  } else if (mode === 'wire') {
    voxelMesh.material = matWire;
    archWireMat.color.setHex(PROJECTS[activeIndex].accentHex);
    archWireMat.opacity = 0.65;
    reflector.visible = true;
    bloomPass.strength = 0.68;
    bloomPass.threshold = 0.55;
    cinemaPass.uniforms.uCA.value = 0.0028;
  } else {
    voxelMesh.material = matHolo;
    archWireMat.color.setHex(0x38bdf8);
    archWireMat.opacity = 0.32;
    reflector.visible = true;
    bloomPass.strength = 0.52;
    bloomPass.threshold = 0.60;
    cinemaPass.uniforms.uCA.value = 0.0020;
  }
}

// Drawer Logic (Real Project Dossiers & About)
const drawer = document.getElementById('dossier-drawer');
const backdrop = document.getElementById('drawer-backdrop');

function openDossier(data, isAbout = false) {
  document.getElementById('d-kicker').textContent = isAbout
    ? data.kicker
    : `DOSSIER // 0${activeIndex + 1} · ${data.kicker}`;
  document.getElementById('d-title').textContent = data.title;
  document.getElementById('d-tagline').textContent = data.tagline;

  const ptsEl = document.getElementById('d-points');
  ptsEl.innerHTML = data.points.map(pt => `<li>${pt}</li>`).join('');

  const pillsEl = document.getElementById('d-pills');
  pillsEl.innerHTML = data.pills.map(pl => `<span class="drawer-pill">${pl}</span>`).join('');

  const linksEl = document.getElementById('d-links');
  linksEl.innerHTML = data.links.map(lk =>
    `<a class="drawer-link" href="${lk.url}" target="_blank" rel="noopener">
       <span>${lk.label}</span><span class="badge">${lk.badge}</span>
     </a>`
  ).join('');

  drawer.classList.add('open');
  backdrop.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDossier() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.idx-btn').forEach(btn => {
  btn.addEventListener('click', () => setProject(Number(btn.dataset.idx)));
});
document.querySelectorAll('.shader-btn').forEach(btn => {
  btn.addEventListener('click', () => setShaderMode(btn.dataset.mode));
});
document.getElementById('c-inspect').addEventListener('click', () => openDossier(PROJECTS[activeIndex]));
document.getElementById('nav-about').addEventListener('click', () => openDossier(ABOUT_DOSSIER, true));
document.getElementById('open-about').addEventListener('click', () => openDossier(ABOUT_DOSSIER, true));
document.getElementById('nav-work').addEventListener('click', closeDossier);
document.getElementById('drawer-close').addEventListener('click', closeDossier);
backdrop.addEventListener('click', closeDossier);
document.getElementById('prev-btn').addEventListener('click', () => setProject(activeIndex - 1));
document.getElementById('next-btn').addEventListener('click', () => setProject(activeIndex + 1));

// Wheel & Keyboard Navigation
window.addEventListener('wheel', e => {
  if (drawer.classList.contains('open') || wheelLock) return;
  if (Math.abs(e.deltaY) < 18) return;
  wheelLock = true;
  setProject(activeIndex + (e.deltaY > 0 ? 1 : -1));
  setTimeout(() => { wheelLock = false; }, 520);
}, { passive: true });

window.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDossier();
  if (drawer.classList.contains('open')) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setProject(activeIndex + 1);
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setProject(activeIndex - 1);
  if (e.key === 'Enter') openDossier(PROJECTS[activeIndex]);
  if (e.key.toLowerCase() === 'm') {
    const order = ['pbr', 'wire', 'holo'];
    setShaderMode(order[(order.indexOf(activeMode) + 1) % order.length]);
  }
});

// Pointer Orbit + Touch Swipe
let touchStartX = 0, touchStartY = 0;
canvas.addEventListener('pointerdown', e => {
  dragging = true;
  lastX = touchStartX = e.clientX;
  lastY = touchStartY = e.clientY;
});
window.addEventListener('pointerup', e => {
  if (dragging && isMobile) {
    const dx = e.clientX - touchStartX;
    const dy = Math.abs(e.clientY - touchStartY);
    if (Math.abs(dx) > 58 && dy < 70) {
      setProject(activeIndex + (dx < 0 ? 1 : -1));
    }
  }
  dragging = false;
});
window.addEventListener('pointermove', e => {
  const nx = e.clientX / window.innerWidth;
  const ny = e.clientY / window.innerHeight;
  coordReadout.textContent = `X ${nx.toFixed(3)} · Y ${ny.toFixed(3)}`;
  mouseNDC.set(nx * 2 - 1, -(ny * 2 - 1));

  if (dragging) {
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    targetYaw = Math.max(-0.85, Math.min(0.85, targetYaw - dx * 0.0045));
    targetPitch = Math.max(-0.28, Math.min(0.32, targetPitch + dy * 0.003));
  }
});

// Shanghai Clock
function updateClock() {
  const now = new Date();
  const str = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Shanghai', hour12: false });
  clockReadout.innerHTML = `${str} <b>SHANGHAI</b>`;
}
updateClock();
setInterval(updateClock, 1000);

// ============================================================================
// 10. FUNTECH CRT BOOT SEQUENCE (FAST & SKIPPABLE)
// ============================================================================
const preloader = document.getElementById('preloader');
const bootLog = document.getElementById('boot-log');
const bootBar = document.getElementById('boot-bar');
const bootPct = document.getElementById('boot-pct');

const bootSteps = [
  'INIT // <span class="hi">LYCORECO.OS 26.12</span> · DA.ATRIUM RUNTIME',
  'GPU  // WEBGL2 + PLANAR_REFLECTOR + UNREAL_BLOOM ... <span class="ok">OK</span>',
  `CORE // <span class="red">${VOXEL_COUNT.toLocaleString()} INSTANCED VOXELS</span> · 4 MORPH TARGETS ... <span class="ok">OK</span>`,
  'SYNC // EDEN · NEXUSOPS · GOOGLE_OSS (8 PRs) · LYCORECO ... <span class="ok">READY</span>',
];

function dismissBoot() {
  preloader.classList.add('hidden');
}
document.getElementById('boot-enter').addEventListener('click', dismissBoot);

let bStep = 0;
const bootTimer = setInterval(() => {
  if (bStep < bootSteps.length) {
    bootLog.innerHTML += `<div>${bootSteps[bStep]}</div>`;
    bStep++;
    const pct = Math.round((bStep / bootSteps.length) * 100);
    bootBar.style.width = `${pct}%`;
    bootPct.textContent = `${pct}%`;
  } else {
    clearInterval(bootTimer);
    setTimeout(dismissBoot, 420);
  }
}, 170);

// ============================================================================
// 11. DYNAMIC 3D-TO-2D PROJECTED ANGLED HUD CALLOUT TRACKING
// ============================================================================
const anchor3D = new THREE.Vector3();
function updateCalloutLine() {
  if (window.innerWidth <= 820) return;

  // Project a point on the upper-right shoulder of the 3D monolith into 2D screen space
  anchor3D.set(0.65, 3.15, 0.35).applyMatrix4(monolithGroup.matrixWorld);
  anchor3D.project(camera);

  const ax = (anchor3D.x * 0.5 + 0.5) * window.innerWidth;
  const ay = (-anchor3D.y * 0.5 + 0.5) * window.innerHeight;

  const elbowX = Math.min(window.innerWidth - 380, Math.max(ax + 68, window.innerWidth * 0.58));
  const elbowY = Math.max(150, Math.min(window.innerHeight - 250, ay - 52));
  const endX = elbowX + 74;

  calloutAnchor.setAttribute('cx', ax.toFixed(1));
  calloutAnchor.setAttribute('cy', ay.toFixed(1));
  calloutRing.setAttribute('cx', ax.toFixed(1));
  calloutRing.setAttribute('cy', ay.toFixed(1));
  calloutLine.setAttribute('points', `${ax.toFixed(1)},${ay.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${endX.toFixed(1)},${elbowY.toFixed(1)}`);

  calloutPanel.style.left = `${(endX + 14).toFixed(1)}px`;
  calloutPanel.style.top = `${(elbowY - 38).toFixed(1)}px`;
}

// ============================================================================
// 12. MAIN 60 FPS RENDER & VOXEL PHYSICS LOOP
// ============================================================================
window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.fov = w <= 820 ? 54 : 42;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
});

const clock = new THREE.Clock();
const mat4 = new THREE.Matrix4();
const posVec = new THREE.Vector3();
const quat = new THREE.Quaternion();
const euler = new THREE.Euler();
const scaleVec = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  // Update shaders
  godRayMat.uniforms.uTime.value = elapsed;
  waterRippleMat.uniforms.uTime.value = elapsed;
  matHolo.uniforms.uTime.value = elapsed;
  cinemaPass.uniforms.uTime.value = elapsed;

  // Smooth camera & cursor parallax
  if (!dragging) {
    targetYaw += (mouseNDC.x * 0.24 - targetYaw) * 0.035;
    targetPitch += (-mouseNDC.y * 0.12 - targetPitch) * 0.035;
  }
  curYaw += (targetYaw - curYaw) * 0.07;
  curPitch += (targetPitch - curPitch) * 0.07;

  curCamPos.lerp(targetCamPos, 0.055);
  curCamLook.lerp(targetCamLook, 0.055);

  const camRadius = Math.hypot(curCamPos.x, curCamPos.z);
  const baseAngle = Math.atan2(curCamPos.x, curCamPos.z);
  camera.position.x = Math.sin(baseAngle + curYaw) * camRadius;
  camera.position.z = Math.cos(baseAngle + curYaw) * camRadius;
  camera.position.y = curCamPos.y + curPitch * 1.4 + Math.sin(elapsed * 0.65) * 0.06;
  camera.lookAt(curCamLook);

  // Animate rain streaks falling down
  const rArr = rainGeom.attributes.position.array;
  for (let i = 0; i < RAIN_COUNT; i++) {
    const dy = rainSpeeds[i] * dt;
    rArr[i * 6 + 1] -= dy;
    rArr[i * 6 + 4] -= dy;
    if (rArr[i * 6 + 1] < 0.05) {
      const top = 7.2 + Math.random() * 2.0;
      const len = 0.26 + Math.random() * 0.28;
      rArr[i * 6 + 1] = top;
      rArr[i * 6 + 4] = top - len;
    }
  }
  rainGeom.attributes.position.needsUpdate = true;

  // Slowly rotate and breathe the voxel monolith
  monolithGroup.rotation.y = elapsed * 0.16;
  coreOrb.rotation.x = elapsed * 0.7;
  coreOrb.rotation.y = -elapsed * 1.1;
  coreOrb.scale.setScalar(1.0 + Math.sin(elapsed * 2.4) * 0.12);

  // Morph 3,200 instanced 3D voxels with organic turbulence & subtle cursor energy ripple
  const tArr = targets[activeIndex];
  const lerpK = Math.min(1.0, dt * 4.2);
  const mx = mouseNDC.x * 2.4;
  const my = 2.6 + mouseNDC.y * 2.0;

  for (let i = 0; i < VOXEL_COUNT; i++) {
    const tgt = tArr[i];
    const i3 = i * 3;
    const wave = Math.sin(elapsed * 1.4 + i * 0.037) * 0.045;
    let tx = tgt.x + wave;
    let ty = tgt.y + Math.cos(elapsed * 1.15 + i * 0.029) * 0.04;
    let tz = tgt.z + Math.sin(elapsed * 1.25 + i * 0.043) * 0.045;

    // Tactile 3D cursor magnetic push
    const dx = tx - mx;
    const dy = ty - my;
    const d2 = dx * dx + dy * dy;
    if (d2 < 1.35 && d2 > 0.001) {
      const push = (1.35 - d2) * 0.24;
      tx += (dx / Math.sqrt(d2)) * push;
      ty += (dy / Math.sqrt(d2)) * push;
    }

    curPos[i3 + 0] += (tx - curPos[i3 + 0]) * lerpK;
    curPos[i3 + 1] += (ty - curPos[i3 + 1]) * lerpK;
    curPos[i3 + 2] += (tz - curPos[i3 + 2]) * lerpK;
    curScale[i] += (tgt.s - curScale[i]) * lerpK;

    posVec.set(curPos[i3 + 0], curPos[i3 + 1], curPos[i3 + 2]);
    euler.set(
      curRot[i3 + 0] + elapsed * 0.18,
      curRot[i3 + 1] + elapsed * 0.22,
      curRot[i3 + 2]
    );
    quat.setFromEuler(euler);
    scaleVec.setScalar(curScale[i]);
    mat4.compose(posVec, quat, scaleVec);
    voxelMesh.setMatrixAt(i, mat4);
  }
  voxelMesh.instanceMatrix.needsUpdate = true;

  // Subtle rim light breathing
  rimLightA.intensity = 15 + Math.sin(elapsed * 1.8) * 3.5;
  rimLightB.intensity = 14 + Math.cos(elapsed * 1.5) * 3.0;

  updateCalloutLine();
  composer.render();
}

setProject(0);
const qp = new URLSearchParams(window.location.search);
if (qp.has('idx')) setProject(Number(qp.get('idx')) || 0);
if (qp.has('mode') && ['pbr', 'wire', 'holo'].includes(qp.get('mode'))) setShaderMode(qp.get('mode'));
if (qp.get('skip') === '1') { clearInterval(bootTimer); dismissBoot(); }
animate();
