export interface ChecklistItem {
  id: string;
  text: string;
  /** optional internal link */
  link?: string;
  reward?: number;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  icon: string;
  color: string;
  items: ChecklistItem[];
}

export const checklistGroups: ChecklistGroup[] = [
  {
    id: "basics",
    title: "فاز ۱ — پایه‌ها و اولین صحنه",
    icon: "🌱",
    color: "text-violet-300 border-violet-500/40",
    items: [
      { id: "c1", text: "JavaScript ES6+ را مرور کردم (کلاس، ماژول، async)", link: "/learn/0-javascript-essentials", reward: 10 },
      { id: "c2", text: "مفاهیم بردار و ماتریس را در حد Three.js فهمیدم", link: "/learn/1-math-fundamentals", reward: 10 },
      { id: "c3", text: "فهمیدم WebGL و Three.js چه رابطه‌ای دارند", link: "/learn/2-introduction", reward: 10 },
      { id: "c4", text: "اولین پروژه Three.js را با Vite راه انداختم", link: "/learn/2-introduction", reward: 15 },
      { id: "c5", text: "یک مکعب را داخل Scene رندر کردم", link: "/learn/2-introduction", reward: 15 },
      { id: "c6", text: "تفاوت PerspectiveCamera و OrthographicCamera را بلدم", link: "/learn/3-cameras", reward: 10 },
      { id: "c7", text: "دوربین را با OrbitControls چرخاندم", reward: 10 },
      { id: "c8", text: "رفتار resize را درست پیاده کردم", reward: 10 },
    ],
  },
  {
    id: "objects",
    title: "فاز ۲ — اشیاء، متریال و نور",
    icon: "🧊",
    color: "text-blue-300 border-blue-500/40",
    items: [
      { id: "c9", text: "position/rotation/scale را با اعداد رادیان تنظیم کردم", link: "/learn/4-transforms", reward: 10 },
      { id: "c10", text: "سلسله‌مراتب والد-فرزند را با Group امتحان کردم", link: "/learn/4-transforms", reward: 10 },
      { id: "c11", text: "حداقل ۵ هندسه مختلف ساخت و مقایسه کردم", link: "/learn/5-geometry", reward: 10 },
      { id: "c12", text: "یک BufferGeometry با vertex های دستی ساختم", link: "/learn/5-geometry", reward: 20 },
      { id: "c13", text: "تفاوت MeshBasicMaterial و MeshStandardMaterial را می‌دانم", link: "/learn/6-materials", reward: 10 },
      { id: "c14", text: "با metalness و roughness ظاهر PBR ساختم", link: "/learn/6-materials", reward: 15 },
      { id: "c15", text: "تکسچر با repeat و wrap روی سطوح گذاشتم", link: "/learn/7-textures", reward: 15 },
      { id: "c16", text: "مفهوم UV و نحوه نگاشت تصویر را فهمیدم", link: "/learn/7-textures", reward: 10 },
      { id: "c17", text: "هر ۵ نوع نور اصلی را تست کردم", link: "/learn/8-lights", reward: 15 },
      { id: "c18", text: "سایه واقعی با DirectionalLight فعال کردم", link: "/learn/8-lights", reward: 15 },
    ],
  },
  {
    id: "assets-motion",
    title: "فاز ۳ — انیمیشن و Asset ها",
    icon: "🎬",
    color: "text-pink-300 border-pink-500/40",
    items: [
      { id: "c19", text: "حلقه انیمیشن با Clock و delta نوشتم", link: "/learn/10-animation", reward: 10 },
      { id: "c20", text: "حرکت نرم با lerp و damping پیاده کردم", link: "/learn/10-animation", reward: 10 },
      { id: "c21", text: "یک GLTF مدل واقعی لود کردم", link: "/learn/9-loading-assets", reward: 15 },
      { id: "c22", text: "مدل فشرده با DRACOLoader اجرا کردم", link: "/learn/9-loading-assets", reward: 15 },
      { id: "c23", text: "LoadingManager برای نوار پیشرفت ساختم", link: "/learn/9-loading-assets", reward: 10 },
      { id: "c24", text: "کلیک و هاور روی اشیاء با Raycaster گرفتم", link: "/learn/11-raycasting", reward: 15 },
      { id: "c25", text: "Environment/HDRI برای بازتاب‌های PBR ست کردم", link: "/learn/12-environments", reward: 15 },
    ],
  },
  {
    id: "advanced",
    title: "فاز ۴ — سطح پیشرفته",
    icon: "⚡",
    color: "text-fuchsia-300 border-fuchsia-500/40",
    items: [
      { id: "c26", text: "سیستم ذرات با Points ساختم", link: "/learn/13-particles", reward: 15 },
      { id: "c27", text: "اولین ShaderMaterial خودم را نوشتم", link: "/learn/14-shaders", reward: 25 },
      { id: "c28", text: "GLSL vertex و fragment را از هم تشخیص می‌دهم", link: "/learn/14-shaders", reward: 15 },
      { id: "c29", text: "Uniform از JS به GPU فرستادم", link: "/learn/14-shaders", reward: 15 },
      { id: "c30", text: "افکت Bloom با EffectComposer اضافه کردم", link: "/learn/15-postprocessing", reward: 20 },
      { id: "c31", text: "۱۰۰۰ شیء را با InstancedMesh رندر کردم", link: "/learn/16-performance", reward: 25 },
      { id: "c32", text: "پرفورمنس را با Stats.js اندازه گرفتم", link: "/learn/16-performance", reward: 10 },
      { id: "c33", text: "فیزیک ساده با cannon-es ساختم", link: "/learn/17-physics", reward: 25 },
    ],
  },
  {
    id: "projects",
    title: "فاز ۵ — پروژه‌های خفن گیتهاب",
    icon: "🚀",
    color: "text-cyan-300 border-cyan-500/40",
    items: [
      { id: "c34", text: "کهکشان‌ساز ذرات را ساختم", link: "/projects/galaxy-generator", reward: 30 },
      { id: "c35", text: "زمین چرخان با جوّ و ابر ساختم", link: "/projects/earth-3d", reward: 30 },
      { id: "c36", text: "سیستم خورشیدی تعاملی کامل کردم", link: "/projects/solar-system", reward: 30 },
      { id: "c37", text: "بازی مسابقه‌ای فیزیکی ساختم (الگوی racing-game)", link: "/projects/racing-game", reward: 40 },
      { id: "c38", text: "پیکربندی‌کننده محصول با GLTF و UI ساختم", link: "/projects/product-configurator", reward: 30 },
      { id: "c39", text: "ویژوالایزر موسیقی سه‌بعدی ساختم", link: "/projects/audio-visualizer", reward: 30 },
      { id: "c40", text: "پورتفولیوی سه‌بعدی با اسکرول ساختم", link: "/projects/3d-portfolio", reward: 35 },
      { id: "c41", text: "مورف ذرات بین دو شکل پیاده کردم", link: "/projects/particle-morph", reward: 35 },
    ],
  },
  {
    id: "mastery",
    title: "فاز ۶ — تثبیت و حرفه‌ای شدن",
    icon: "🏆",
    color: "text-amber-300 border-amber-500/40",
    items: [
      { id: "c42", text: "حداقل ۳۰۰ تست آکادمی را جواب دادم", link: "/quiz", reward: 40 },
      { id: "c43", text: "در تست‌ها ۸۵٪+ دقت گرفتم", link: "/quiz", reward: 50 },
      { id: "c44", text: "حداقل ۵۰ تمرین گام‌به‌گام حل کردم", link: "/exercises", reward: 40 },
      { id: "c45", text: "React Three Fiber و drei را یاد گرفتم", link: "/learn/18-r3f", reward: 30 },
      { id: "c46", text: "لیست awesome-threejs را مرور کردم و منبع برگزیدم", link: "/projects", reward: 10 },
      { id: "c47", text: "پروژه شخصی‌ام را روی گیتهاب منتشر کردم", reward: 50 },
      { id: "c48", text: "یک پروژه Three.js به دیگران آموزش دادم", reward: 50 },
    ],
  },
];
