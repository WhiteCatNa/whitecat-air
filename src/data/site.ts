export const SITE = {
  name: 'WhiteCat Air',
  tagline: '晴空、毛玻璃与二次元独立空间',
  description:
    'WhiteCatNa 的二次元苹果风独立站：新海诚晴空与星夜双景切换、Apple Liquid Glass 毛玻璃便当网格、原创插画廊、治愈氛围音盒与作品橱窗。',
  url: 'https://whitecat-air.pages.dev',
  author: 'WhiteCatNa',
  github: 'https://github.com/WhiteCatNa',
  techSite: 'https://whitecatna.pages.dev',
  nav: [
    { label: '晴空主页', href: '/' },
    { label: '插画廊', href: '/gallery' },
    { label: '作品橱窗', href: '/works' },
    { label: '随笔', href: '/notes' },
  ],
} as const;

export const QUOTES = [
  { text: '抬头看见积雨云的时候，连写代码的风都变得透明。', tag: 'Summer Sky' },
  { text: '把硬核的工程逻辑，装进轻盈通透的玻璃盒子里。', tag: 'Craft' },
  { text: '列车沿着海边驶过，留下一串不会过期的像素与坐标。', tag: 'Coastal Rail' },
  { text: '白昼是新海诚的天青，入夜是带着微光的彗星星海。', tag: 'Day & Night' },
  { text: '好工具应该像清晨的空气一样自然，不用说明书也能懂。', tag: 'Minimalism' },
] as const;

export interface GalleryPiece {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  aspect: string;
  scene: string;
  palette: string[];
  story: string;
}

export const GALLERY: GalleryPiece[] = [
  {
    id: 'coastal-day',
    title: '夏末海滨铁道 · 晴空',
    subtitle: 'Coastal Railway — Summer Cumulus',
    src: '/images/hero-day.jpg',
    aspect: '16 / 9',
    scene: '白昼主视觉',
    palette: ['#38BDF8', '#7DD3FC', '#FFF7ED', '#F472B6'],
    story: '高耸的积雨云与海风拂过的栏杆，白猫正俯瞰着沿着海岸线延伸的铁轨与波光。',
  },
  {
    id: 'coastal-night',
    title: '彗星划过的海滨站 · 星夜',
    subtitle: 'Starlit Overlook — Comet Trail',
    src: '/images/hero-night.jpg',
    aspect: '16 / 9',
    scene: '星夜主视觉',
    palette: ['#0F172A', '#38BDF8', '#F472B6', '#FBBF24'],
    story: '日落之后切入星夜主题：青蓝色彗尾掠过银河，远方小站亮起温暖的琥珀灯光。',
  },
  {
    id: 'studio-desk',
    title: '晴窗下的白猫工作台',
    subtitle: 'Sunlit Minimalist Studio Desk',
    src: '/images/studio-desk.jpg',
    aspect: '16 / 9',
    scene: '日常光影',
    palette: ['#E0F2FE', '#FEF3C7', '#94A3B8', '#38BDF8'],
    story: '浅橡木桌、银色笔电、冒着热气的杯子，和在窗边光束里打盹的小白猫。',
  },
  {
    id: 'whitecat-avatar',
    title: '戴银色耳机的白猫',
    subtitle: 'WhiteCat — Studio Portrait',
    src: '/images/avatar.jpg',
    aspect: '1 / 1',
    scene: '角色设定',
    palette: ['#F8FAFC', '#60A5FA', '#FBCFE8', '#CBD5E1'],
    story: '本站看板猫：偏爱极简银白头戴耳机、夏天的天蓝色和安静的窗边位置。',
  },
];
