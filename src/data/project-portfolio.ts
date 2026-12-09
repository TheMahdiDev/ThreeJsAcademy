import type { Project } from "./projects";

export const projectPortfolio: Project =   {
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
};
