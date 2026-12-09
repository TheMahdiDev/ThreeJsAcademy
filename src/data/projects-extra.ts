import type { Project } from "./projects";

export const projectsExtra: Project[] = [
  {
    slug: "product-configurator",
    title: "پیکربندی‌کننده محصول سه‌بعدی",
    emoji: "👟",
    level: "متوسط",
    hours: "۴ ساعت",
    summary:
      "نمایش محصول (کفش/موبایل/صندلی) با چرخش، انتخاب رنگ و متریال از UI، نمایش اجزا با هاور و قیمت‌گذاری زنده. پرکاربردترین پروژه تجارت الکترونیک.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "پروژه‌های configurator بخش پرطرفدار لیست awesome؛ الگوی مشترکشان لود GLTF + تغییر متریال با UI است.",
    },
    skills: ["GLTFLoader", "Raycasting", "UI overlay", "Materials"],
    steps: [
      {
        title: "گام ۱ — صحنه استودیویی",
        body: "یک Canvas با پس‌زمینه روشن و نور نرم سه‌نوره. برای محصول، RoomEnvironment بهتر از نور خام جواب می‌دهد چون بازتاب‌های PBR را طبیعی می‌کند.",
        code: `import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color("#f5f5f4");

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment()).texture;

camera.position.set(0, 0.4, 3);
camera.lookAt(0, 0, 0);`,
      },
      {
        title: "گام ۲ — لود مدل محصول",
        body: "یک مدل GLTF رایگان از Sketchfab یا Poly Pizza بگیر (لایسنس CC). مهم: traverse و ساختن فهرست متریال‌های قابل تغییر، تا UI بداند چه چیزهایی را می‌تواند رنگ کند.",
        code: `import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const parts = []; // { name, mesh } — اجزای قابل تغییر رنگ

new GLTFLoader().load("/models/sneaker.glb", (gltf) => {
  const product = gltf.scene;
  scene.add(product);

  product.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      parts.push({ name: child.material.name || child.name, mesh: child });
    }
  });

  // ساخت UI انتخاب بر اساس اجزای واقعی مدل
  buildPartsPanel(parts);
});`,
      },
      {
        title: "گام ۳ — تغییر رنگ و متریال از UI",
        body: "هر رنگ = ست کردن color روی متریال mesh. برای متریال‌های خاص (چرم/جیر/مش)، metalness و roughness هم عوض می‌شوند.",
        code: `const colors = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#8b5cf6", "#111827"];

function setColor(partMesh, hex) {
  partMesh.material.color.set(hex);
}
function setFinish(partMesh, finish) {
  if (finish === "چرم") { partMesh.material.metalness = 0.0; partMesh.material.roughness = 0.7; }
  if (finish === "براق") { partMesh.material.metalness = 0.8; partMesh.material.roughness = 0.15; }
  if (finish === "جیر")  { partMesh.material.metalness = 0.0; partMesh.material.roughness = 1.0; }
}`,
      },
      {
        title: "گام ۴ — هاور روی اجزا",
        body: "با raycaster وقتی ماوس روی قطعه‌ای می‌رود، آن قطعه کمی روشن می‌شود و نامش نمایش داده می‌شود — تعامل که محصول را «زنده» نشان می‌دهد.",
        code: `const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hovered = null;

renderer.domElement.addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(parts.map((p) => p.mesh));
  const hit = hits[0]?.object || null;

  if (hovered && hovered !== hit) hovered.material.emissiveIntensity = 0;
  if (hit) {
    hit.material.emissive.set(0x8b5cf6);
    hit.material.emissiveIntensity = 0.25;
    showTooltip(hit.material.name || hit.name);
  }
  hovered = hit;
});`,
      },
      {
        title: "گام ۵ — OrbitControls محدود",
        body: "برای محصول، کاربر فقط باید بچرخاند و زوم کند؛ جابه‌جایی و چرخش آزاد مزاحم است.",
        code: `const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false;      // جابه‌جایی غیرفعال
controls.minDistance = 1.5;
controls.maxDistance = 6;
controls.autoRotate = true;      // چرخش نمایشی وقتی کاربر بی‌کار است
controls.autoRotateSpeed = 1.2;
controls.enableDamping = true;`,
      },
      {
        title: "گام ۶ — قیمت زنده و اشتراک‌گذاری",
        body: "قیمت را از ترکیب انتخاب‌ها حساب کن و در UI آپدیت کن. برای اشتراک‌گذاری، state را در URL query نگه دار (?color=#ef4444&finish=چرم) تا لینک محصول قابل فرستادن باشد.",
      },
    ],
  },
  {
    slug: "audio-visualizer",
    title: "ویژوالایزر موسیقی سه‌بعدی",
    emoji: "🎧",
    level: "متوسط",
    hours: "۳-۴ ساعت",
    summary:
      "صدای موسیقی به موج، ذرات و نور تبدیل می‌شود: Web Audio API + AnalyserNode + Points. ترکیب دو دنیای صوت و گرافیک GPU.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "ویژوالایزرها ژانر محبوب awesome-threejs هستند؛ این آموزش پایه همه آن‌ها را می‌سازد.",
    },
    skills: ["Web Audio API", "Points", "Realtime data", "Shaders"],
    steps: [
      {
        title: "گام ۱ — اتصال به Web Audio",
        body: "AnalyserNode هر فریم طیف فرکانسی را در یک Uint8Array می‌دهد؛ این آرایه بیت‌به‌بیت به Three.js می‌رود. لود فایل با fetch یا Audio.",
        code: `const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 256; // دقت طیف

const audio = new Audio("/music/track.mp3");
audio.crossOrigin = "anonymous";
const source = audioCtx.createMediaElementSource(audio);
source.connect(analyser);
analyser.connect(audioCtx.destination); // خروجی به اسپیکر

// شروع فقط با تعامل کاربر (سیاست مرورگرها)
document.querySelector("#play").addEventListener("click", () => {
  audioCtx.resume();
  audio.play();
});`,
      },
      {
        title: "گام ۲ — مکعب‌های فرکانسی",
        body: "۱۶ ستون (مکعب) که ارتفاعشان از دامنه فرکانس می‌آید. گروه میانی برای چرخش کل.",
        code: `const BARS = 32;
const bars = new THREE.Group();
scene.add(bars);

const freqData = new Uint8Array(analyser.frequencyBinCount);

for (let i = 0; i < BARS; i++) {
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 1, 0.2),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / BARS, 0.8, 0.5),
    })
  );
  const angle = (i / BARS) * Math.PI * 2;
  bar.position.set(Math.cos(angle) * 4, 0.5, Math.sin(angle) * 4);
  bar.userData.index = i;
  bars.add(bar);
}`,
      },
      {
        title: "گام ۳ — سینک با موسیقی",
        body: "هر فریم getByteFrequencyData بگیر و ارتفاع هر ستون را lerp کن — بدون lerp، ستون‌ها لرزش عصبی دارند!",
        code: `function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  if (!audio.paused) {
    analyser.getByteFrequencyData(freqData);
    bars.children.forEach((bar) => {
      const v = freqData[bar.userData.index] / 255; // 0..1
      const targetH = 0.5 + v * 6;
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, targetH, 0.25);
      bar.position.y = bar.scale.y / 2;
      bar.material.emissiveIntensity = v * 2;
    });
    bars.rotation.y += delta * 0.2;
  }

  renderer.render(scene, camera);
}
animate();`,
      },
      {
        title: "گام ۴ — ذرات برای زیرصدا",
        body: "دامنه کل موسیقی (میانگین فرکانس‌ها) را بگیر و با آن شدت نور یا اندازه یک ابر ذره مرکزی را کنترل کن.",
        code: `const particles = new THREE.Points(
  new THREE.BufferGeometry().setAttribute(
    "position", new THREE.BufferAttribute(
      new Float32Array(2000 * 3).map(() => (Math.random() - 0.5) * 12), 3
    )
  ),
  new THREE.PointsMaterial({ color: 0x8b5cf6, size: 0.04, transparent: true })
);
scene.add(particles);

// در حلقه:
const bass = freqData.slice(0, 8).reduce((a, b) => a + b, 0) / (8 * 255);
particles.material.size = 0.03 + bass * 0.08;
particles.rotation.y -= delta * (0.1 + bass);`,
      },
      {
        title: "گام ۵ — میکروفون زنده",
        body: "به‌جای فایل، getUserMedia بگیر و میکروفون را به analyser وصل کن — ویژوالایزر زنده برای کنسرت یا پخش سیستمی. یادت باشد فقط روی https و با اجازه کاربر کار می‌کند.",
      },
    ],
  },
  {
    slug: "3d-portfolio",
    title: "پورتفولیوی سه‌بعدی با اسکرول",
    emoji: "💼",
    level: "پیشرفته",
    hours: "۶-۸ ساعت",
    summary:
      "وب‌سایت شخصی که در آن اسکرول صفحه، دوربین را در یک صحنه پیوسته می‌برد: از هیرو تا بخش پروژه‌ها. ژانر پرمتقاضی فریلنسری.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "بخش portfolio و creative sites لیست awesome؛ الگوی مشترک: canvas ثابت + سینک اسکرول با دوربین.",
    },
    skills: ["Scroll sync", "GSAP", "HTML overlay", "Camera path"],
    steps: [
      {
        title: "گام ۱ — ساختار: canvas ثابت + محتوای اسکرولی",
        body: "canvas با position: fixed پشت کل صفحه؛ بخش‌های HTML روی آن با اسکرول عادی. کل راز این پروژه، سینک کردن پیشرفت اسکرول با انیمیشن دوربین است.",
        code: `<style>
  #webgl { position: fixed; inset: 0; z-index: 0; }
  .content { position: relative; z-index: 1; pointer-events: none; }
  .content a, .content button { pointer-events: auto; }
</style>
<canvas id="webgl"></canvas>
<div class="content">
  <section class="hero" data-scene="hero">...</section>
  <section class="about" data-scene="about">...</section>
  <section class="projects" data-scene="projects">...</section>
  <section class="contact" data-scene="contact">...</section>
</div>`,
      },
      {
        title: "گام ۲ — محاسبه پیشرفت اسکرول",
        body: "progress از ۰ تا ۱ = scrollTop / (scrollHeight - viewportHeight). هر بخش یک بازه دارد؛ درون بازه دوربین بین دو کلید (keyframe) میان‌یابی می‌شود.",
        code: `const scrollProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  return window.scrollY / max;
};

// کلیدهای دوربین برای هر صحنه
const cameraKeys = [
  { at: 0,    pos: [0, 0.5, 8],  look: [0, 0, 0] },    // هیرو
  { at: 0.33, pos: [-4, 2, 5],   look: [-2, 0, 0] },   // درباره من
  { at: 0.66, pos: [4, 1, 4],    look: [2, 0, 0] },    // پروژه‌ها
  { at: 1,    pos: [0, 5, 2],    look: [0, 0, 0] },    // تماس
];`,
      },
      {
        title: "گام ۳ — حرکت نرم دوربین",
        body: "هر فریم دوربین به کلید هدف lerp می‌شود؛ برای نرمی حرفه‌ای از GSAP یا damp استفاده کن.",
        code: `function updateCameraByScroll(delta) {
  const p = scrollProgress();
  // پیدا کردن دو کلید اطراف p
  let next = cameraKeys.find((k) => k.at >= p) || cameraKeys[cameraKeys.length - 1];
  let prev = cameraKeys[cameraKeys.indexOf(next) - 1] || cameraKeys[0];
  const t = (p - prev.at) / (next.at - prev.at); // 0..1 بین دو کلید

  const targetPos = new THREE.Vector3(
    ...prev.pos
  ).lerp(new THREE.Vector3(...next.pos), t);

  camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.x, 5, delta);
  camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.y, 5, delta);
  camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.z, 5, delta);
  camera.lookAt(...next.look);
}`,
      },
      {
        title: "گام ۴ — اشیاء صحنه هر بخش",
        body: "برای هر بخش یک شیء شاخص بساز: هیرو = مدل شخصی یا لوگوی چرخان، درباره = چند کره شناور، پروژه‌ها = کارت‌های سه‌بعدی با تصویر، تماس = دکمه بزرگ. اشیاء کم و سبک نگه دار.",
        code: `// کارت سه‌بعدی پروژه با تصویر واقعی
const projectsGroup = new THREE.Group();
scene.add(projectsGroup);

projectsData.forEach((p, i) => {
  const tex = new THREE.TextureLoader().load(p.thumbnail);
  const card = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 1.2),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  card.position.set(i % 2 === 0 ? -2.2 : 2.2, -i * 1.5 + 1, 0);
  card.rotation.y = i % 2 === 0 ? 0.3 : -0.3;
  card.userData.link = p.url;
  projectsGroup.add(card);
});`,
      },
      {
        title: "گام ۵ — کلیک روی کارت پروژه",
        body: "raycaster روی کارت‌ها؛ کلیک = باز شدن لینک. چون محتوای HTML روی canvas است، رویدادهای ماوس را روی window بگیر یا pointer-events را مدیریت کن.",
        code: `window.addEventListener("click", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(projectsGroup.children)[0];
  if (hit) window.open(hit.object.userData.link, "_blank");
});`,
      },
      {
        title: "گام ۶ — پرفورمنس و انتشار",
        body: "روی موبایل: pixelRatio محدود، مدل‌های سبک، و غیرفعال کردن سایه. بعد از تست Lighthouse، روی Vercel/Netlify منتشر کن و لینکش را در رزومه بگذار — همین پروژه گواه عملی مهارت Three.js توست.",
      },
    ],
  },
];
