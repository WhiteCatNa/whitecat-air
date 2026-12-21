export type WorkGroup = 'app' | 'game' | 'engineering' | 'lab';

export interface WorkCard {
  id: string;
  name: string;
  tagline: string;
  group: WorkGroup;
  groupLabel: string;
  platform: string;
  gradient: string;
  glyph: string;
  summary: string;
  highlights: string[];
  url: string;
  stars?: number;
}

export const WORK_GROUPS: Record<'all' | WorkGroup, string> = {
  all: '全部橱窗',
  app: '原生应用',
  game: '独立游戏',
  engineering: '工程测量',
  lab: '技术实验',
};

export const WORKS: WorkCard[] = [
  {
    id: 'memo-android',
    name: '白猫手帐',
    tagline: 'WhiteCat Note · 本地优先 AI 手帐',
    group: 'app',
    groupLabel: '原生应用',
    platform: 'Android · Kotlin / Compose',
    gradient: 'linear-gradient(135deg, #38BDF8 0%, #818CF8 55%, #F472B6 100%)',
    glyph: '🐾',
    summary: '离线优先的轻量 Android 手帐与 AI 备忘 App，采用 Material 3 + Room 数据库，支持 BYOK 接入 DeepSeek / OpenAI。',
    highlights: ['离线优先', 'Jetpack Compose', 'BYOK AI'],
    url: 'https://github.com/WhiteCatNa/memo-android',
    stars: 2,
  },
  {
    id: 'midofchaos',
    name: '《潮间带》',
    tagline: 'Intertidal · 海岸潮汐治愈系独立游戏',
    group: 'game',
    groupLabel: '独立游戏',
    platform: 'Godot 4 · C++17 / raylib',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #2DD4BF 60%, #A7F3D0 100%)',
    glyph: '🌊',
    summary: '随着海边潮涨潮落展开的像素风种植、赶海与慢生活模拟游戏，包含 Godot 4 + C++17 GDExtension 核心架构与经典 raylib 版本。',
    highlights: ['潮汐生态', 'GDExtension', '像素治愈'],
    url: 'https://github.com/WhiteCatNa/MidOfChaos',
  },
  {
    id: 'mac-mouse-center',
    name: 'Mac Mouse Center',
    tagline: '零依赖 macOS 通用键鼠控制中心',
    group: 'app',
    groupLabel: '原生应用',
    platform: 'macOS · Swift / SwiftUI',
    gradient: 'linear-gradient(135deg, #64748B 0%, #3B82F6 55%, #38BDF8 100%)',
    glyph: '🖱️',
    summary: '面向多品牌无线/有线外设的原生 macOS 控制台与 CLI，支持按键盘 hidutil 映射、丝滑滚轮平滑与电池电量监测。',
    highlights: ['零依赖原生', '平滑滚动', 'hidutil 映射'],
    url: 'https://github.com/WhiteCatNa/mac-mouse-center',
  },
  {
    id: 'tin-earthwork',
    name: 'TIN 土方算量',
    tagline: 'Delaunay 三角网土方自动计算桌面端',
    group: 'engineering',
    groupLabel: '工程测量',
    platform: 'Desktop · Python',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #FB7185 65%, #F472B6 100%)',
    glyph: '📐',
    summary: '通过 Delaunay 三角剖分构建工程地形 TIN 曲面，自动计算开挖与填筑土方量，把繁琐测绘算量做成清爽桌面工具。',
    highlights: ['Delaunay TIN', '土方工程', '桌面应用'],
    url: 'https://github.com/WhiteCatNa/tin-earthwork',
    stars: 1,
  },
  {
    id: 'music-android-app',
    name: 'Neon Music MVP',
    tagline: '动漫霓虹风 Android 音乐播放器',
    group: 'app',
    groupLabel: '原生应用',
    platform: 'Android · Compose / Media3',
    gradient: 'linear-gradient(135deg, #A855F7 0%, #EC4899 55%, #38BDF8 100%)',
    glyph: '🎧',
    summary: '采用 Jetpack Compose 打造的二次元霓虹视觉播放界面，搭配 Media3 引擎与本地音乐搜索。',
    highlights: ['Compose UI', 'Media3', '动漫美学'],
    url: 'https://github.com/WhiteCatNa/music-android-app',
  },
  {
    id: 'whitecatna-tech',
    name: 'WhiteCatNa 技术主站',
    tagline: '工程测量工具箱 × KaTeX 笔记站',
    group: 'lab',
    groupLabel: '技术实验',
    platform: 'Web · Astro / Cloudflare Pages',
    gradient: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 55%, #93C5FD 100%)',
    glyph: '🧭',
    summary: '极简精密图纸风格的技术主站，内置坐标正反算、圆曲线要素、水准闭合差平差等 6 项离线测量工具与 KaTeX 公式文章。',
    highlights: ['6 项测量工具', '离线 KaTeX', 'Cloudflare Pages'],
    url: 'https://whitecatna.pages.dev/',
  },
];
