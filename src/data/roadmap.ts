export interface RoadmapNode {
  id: string;
  label: string;
  desc: string;
  link?: string;
  linkLabel?: string;
}

export interface RoadmapStage {
  id: string;
  title: string;
  subtitle: string;
  color: string; // tailwind classes for node
  dot: string;
  nodes: RoadmapNode[];
}

export const roadmapStages: RoadmapStage[] = [
  {
    id: "prerequisites",
    title: "پیش‌نیازها",
    subtitle: "قبل از دست زدن به Three.js این‌ها را محکم کن",
    color: "border-zinc-500/50 bg-zinc-500/10 text-zinc-300 hover:border-zinc-400",
    dot: "bg-zinc-400",
    nodes: [
      { id: "p1", label: "HTML و CSS پایه", desc: "ساختار صفحه و استایل‌دهی؛ بوم WebGL داخل صفحه HTML قرار می‌گیرد." },
      { id: "p2", label: "JavaScript مدرن (ES6+)", desc: "const/let، توابع پیکانی، کلاس‌ها، spread و destructuring — زبان اصلی Three.js همین است.", link: "/learn/0-javascript-essentials", linkLabel: "درس مروری" },
      { id: "p3", label: "DOM و Event ها", desc: "رویدادهای موس و صفحه‌کلید پایه هر تعامل سه‌بعدی هستند." },
      { id: "p4", label: "Async / Promise", desc: "لود مدل‌ها و تکسچرها همیشه غیرهمزمان است؛ Promise و async/await باید دستت باشد." },
      { id: "p5", label: "ES Modules", desc: "import/export — Three.js به‌صورت ماژول توزیع می‌شود." },
      { id: "p6", label: "ریاضیات سه‌بعدی", desc: "بردار، ماتریس، درجه و رادیان، مثلثات؛ Three.js خودش حساب می‌کند اما باید معنی‌اش را بفهمی.", link: "/learn/1-math-fundamentals", linkLabel: "درس مروری" },
      { id: "p7", label: "Git و GitHub", desc: "مدیریت نسخه پروژه‌ها و پیدا کردن ریپوهای آموزشی مثل awesome-threejs." },
    ],
  },
  {
    id: "getting-started",
    title: "شروع کار",
    subtitle: "از نصب تا اولین صحنه رندرشده",
    color: "border-violet-500/50 bg-violet-500/10 text-violet-300 hover:border-violet-400",
    dot: "bg-violet-400",
    nodes: [
      { id: "g1", label: "WebGL چیست؟", desc: "رندر GPU، پایپ‌لاین رستر و رابطه Three.js با WebGL.", link: "/learn/2-introduction", linkLabel: "درس ۱" },
      { id: "g2", label: "نصب و راه‌اندازی", desc: "npm، Vite یا import از CDN؛ ساخت اولین پروژه.", link: "/learn/2-introduction", linkLabel: "درس ۲" },
      { id: "g3", label: "Scene / Camera / Renderer", desc: "سه ستون هر اپلیکیشن Three.js.", link: "/learn/2-introduction", linkLabel: "درس ۳" },
      { id: "g4", label: "دوربین Perspective و Orthographic", desc: "تفاوت دو دوربین اصلی و انتخاب درست.", link: "/learn/3-cameras", linkLabel: "درس" },
      { id: "g5", label: "Animation Loop", desc: "requestAnimationFrame و Clock و محاسبه delta.", link: "/learn/10-animation", linkLabel: "درس" },
      { id: "g6", label: "Resize و تنظیم صفحه", desc: "react به تغییر اندازه پنجره و devicePixelRatio." },
      { id: "g7", label: "دیباگ با DevTools", desc: "استفاده از Spector.js و three.js inspector برای دیدن درون GPU." },
    ],
  },
  {
    id: "objects",
    title: "اشیاء و هندسه",
    subtitle: "سنگ‌بنای هر صحنه: Mesh، هندسه و سلسله‌مراتب",
    color: "border-blue-500/50 bg-blue-500/10 text-blue-300 hover:border-blue-400",
    dot: "bg-blue-400",
    nodes: [
      { id: "o1", label: "Object3D و Transform ها", desc: "position، rotation، scale و مفهوم والد-فرزند.", link: "/learn/4-transforms", linkLabel: "درس" },
      { id: "o2", label: "هندسه‌های آماده", desc: "Box، Sphere، Plane، Torus و ده‌ها هندسه دیگر.", link: "/learn/5-geometry", linkLabel: "درس" },
      { id: "o3", label: "BufferGeometry", desc: "attribute های position/normal/uv و ساخت هندسه دلخواه.", link: "/learn/5-geometry", linkLabel: "درس" },
      { id: "o4", label: "Mesh و Group", desc: "گروه‌بندی اشیاء برای حرکت هماهنگ." },
      { id: "o5", label: "Points و Line", desc: "ذرات و خطوط؛ پایه افکت‌های جذاب.", link: "/learn/13-particles", linkLabel: "درس" },
    ],
  },
  {
    id: "materials",
    title: "متریال و تکسچر",
    subtitle: "ظاهر اشیاء را اینجا می‌سازی",
    color: "border-amber-500/50 bg-amber-500/10 text-amber-300 hover:border-amber-400",
    dot: "bg-amber-400",
    nodes: [
      { id: "m1", label: "انواع Material", desc: "Basic، Lambert، Phong، Standard، Physical و تفاوت هزینه‌شان.", link: "/learn/6-materials", linkLabel: "درس" },
      { id: "m2", label: "TextureLoader", desc: "لود تصویر روی سطح، repeat و wrap.", link: "/learn/7-textures", linkLabel: "درس" },
      { id: "m3", label: "UV Mapping", desc: "چطور تصویر روی هندسه می‌نشیند." },
      { id: "m4", label: "Filtering و Mipmap", desc: "NearestFilter، LinearFilter و کیفیت تکسچر از دور و نزدیک." },
      { id: "m5", label: "PBR و Metalness/Roughness", desc: "مدل رندر فیزیکی در MeshStandardMaterial.", link: "/learn/6-materials", linkLabel: "درس" },
    ],
  },
  {
    id: "lights",
    title: "نور و سایه",
    subtitle: "صحنه بدون نور فقط یک دام صوتی است",
    color: "border-orange-500/50 bg-orange-500/10 text-orange-300 hover:border-orange-400",
    dot: "bg-orange-400",
    nodes: [
      { id: "l1", label: "انواع نور", desc: "Ambient، Directional، Point، Spot، Hemisphere و RectArea.", link: "/learn/8-lights", linkLabel: "درس" },
      { id: "l2", label: "سایه (Shadow)", desc: "فعال‌سازی castShadow/receiveShadow و تنظیم shadow camera.", link: "/learn/8-lights", linkLabel: "درس" },
      { id: "l3", label: "محیط (Environment)", desc: "HDRI و RoomEnvironment برای بازتاب‌های واقعی PBR.", link: "/learn/12-environments", linkLabel: "درس" },
      { id: "l4", label: "بهینه‌سازی نور", desc: "هر نور هزینه دارد؛ ترفندهای کاهش هزینه." },
    ],
  },
  {
    id: "animation",
    title: "انیمیشن و تعامل",
    subtitle: "به صحنه جان بده",
    color: "border-pink-500/50 bg-pink-500/10 text-pink-300 hover:border-pink-400",
    dot: "bg-pink-400",
    nodes: [
      { id: "a1", label: "Clock و Delta Time", desc: "چرا سرعت انیمیشن روی هر کامپیوتر باید یکسان باشد.", link: "/learn/10-animation", linkLabel: "درس" },
      { id: "a2", label: "Damping و Easing", desc: "حرکت‌های نرم و طبیعی با lerp و توابع easing." },
      { id: "a3", label: "OrbitControls", desc: "چرخش و زوم دوربین با ماوس.", link: "/learn/10-animation", linkLabel: "درس" },
      { id: "a4", label: "Raycasting", desc: "کلیک و هاور روی اشیاء سه‌بعدی.", link: "/learn/11-raycasting", linkLabel: "درس" },
      { id: "a5", label: "AnimationMixer", desc: "پخش انیمیشن‌های مدل‌های GLTF." },
      { id: "a6", label: "Scroll و GSAP", desc: "اتصال انیمیشن سه‌بعدی به اسکرول صفحه." },
    ],
  },
  {
    id: "assets",
    title: "بارگذاری Asset ها",
    subtitle: "مدل، تکسچر و صدای واقعی",
    color: "border-cyan-500/50 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400",
    dot: "bg-cyan-400",
    nodes: [
      { id: "as1", label: "GLTFLoader", desc: "فرمت استاندارد مدل‌های سه‌بعدی در وب.", link: "/learn/9-loading-assets", linkLabel: "درس" },
      { id: "as2", label: "DRACO و فشرده‌سازی", desc: "کاهش شدید حجم مدل‌ها.", link: "/learn/9-loading-assets", linkLabel: "درس" },
      { id: "as3", label: "LoadingManager", desc: "نوار پیشرفت برای لود کل asset ها." },
      { id: "as4", label: "دریافت مدل رایگان", desc: "Sketchfab، Poly Pizza و آماده‌سازی در Blender." },
    ],
  },
  {
    id: "shaders",
    title: "شیدرها و قدرت GPU",
    subtitle: "سطح پیشرفته: نوشتن کد روی GPU",
    color: "border-fuchsia-500/50 bg-fuchsia-500/10 text-fuchsia-300 hover:border-fuchsia-400",
    dot: "bg-fuchsia-400",
    nodes: [
      { id: "s1", label: "GLSL و ShaderMaterial", desc: "ساختار vertex و fragment shader.", link: "/learn/14-shaders", linkLabel: "درس" },
      { id: "s2", label: "Uniform ها", desc: "ارسال داده از جاوااسکریپت به GPU.", link: "/learn/14-shaders", linkLabel: "درس" },
      { id: "s3", label: "ذرات پیشرفته", desc: "انیمیشن ذرات داخل شیدر با attribute ها.", link: "/learn/13-particles", linkLabel: "درس" },
      { id: "s4", label: "Post-processing", desc: "EffectComposer و افکت‌هایی مثل Bloom و Vignette.", link: "/learn/15-postprocessing", linkLabel: "درس" },
    ],
  },
  {
    id: "performance",
    title: "بهینه‌سازی و پرفورمنس",
    subtitle: "تفاوت دمو با محصول واقعی",
    color: "border-green-500/50 bg-green-500/10 text-green-300 hover:border-green-400",
    dot: "bg-green-400",
    nodes: [
      { id: "pf1", label: "InstancedMesh", desc: "رندر هزاران شیء با یک draw call.", link: "/learn/16-performance", linkLabel: "درس" },
      { id: "pf2", label: "Draw Call ها", desc: "شمارش و کاهش درخواست‌های GPU." },
      { id: "pf3", label: "LOD و Frustum Culling", desc: "نکشتن چیزهایی که دیده نمی‌شوند." },
      { id: "pf4", label: "Stats و اندازه‌گیری", desc: "FPS، زمان فریم و پیدا کردن گلوگاه." },
      { id: "pf5", label: "Mobile و رزولوشن", desc: "کاهش کیفیت هوشمند روی موبایل." },
    ],
  },
  {
    id: "ecosystem",
    title: "فیزیک و اکوسیستم",
    subtitle: "بازی‌سازی و مسیر حرفه‌ای",
    color: "border-rose-500/50 bg-rose-500/10 text-rose-300 hover:border-rose-400",
    dot: "bg-rose-400",
    nodes: [
      { id: "e1", label: "فیزیک با cannon-es", desc: "جسم، برخورد، گرانش و برای بازی‌ها.", link: "/learn/17-physics", linkLabel: "درس" },
      { id: "e2", label: "Rapier و فیزیک WASM", desc: "موتور فیزیک سریع‌تر نسل جدید." },
      { id: "e3", label: "React Three Fiber", desc: "رندر Three.js داخل React با JSX.", link: "/learn/18-r3f", linkLabel: "درس" },
      { id: "e4", label: "drei و helper ها", desc: "کتابخانه ابزار R3F با هزار ستاره گیتهاب.", link: "/learn/18-r3f", linkLabel: "درس" },
      { id: "e5", label: "Blender پایه", desc: "ساخت و اکسپورت مدل شخصی." },
      { id: "e6", label: "WebGPU آینده", desc: "جانشین WebGL و پشتیبانی Three.js از آن." },
    ],
  },
];
