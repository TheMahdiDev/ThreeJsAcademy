import type { Project } from "./projects";

export const projectSolar: Project =   {
    slug: "solar-system",
    title: "سیستم خورشیدی تعاملی",
    emoji: "🪐",
    level: "متوسط",
    hours: "۴-۵ ساعت",
    summary:
      "خورشید، ۸ سیاره با مدار واقع‌گرایانه نسبی، حلقه زحل، ماه و کلیک روی هر سیاره برای دوربین سینمایی. پروژه جامع سلسله‌مراتب و انیمیشن.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "پروژه‌های solar-system در لیست awesome فراوان‌اند؛ این نسخه با سلسله‌مراتب درست Group پیاده می‌شود.",
    },
    skills: ["Group hierarchy", "Orbits", "Raycasting", "Camera animation"],
    steps: [
      {
        title: "گام ۱ — ساختار داده سیاره‌ها",
        body: "اول داده را طراحی کن، بعد کد را. فاصله‌ها و سرعت‌ها را نسبی نگه دار (واقعی‌اش صحنه را خالی می‌کند!).",
        code: `const planetsData = [
  { name: "عطارد", radius: 0.38, orbit: 3,  speed: 4.15, color: 0x9ca3af },
  { name: "زهره",   radius: 0.95, orbit: 4.2, speed: 1.62, color: 0xe8b04b },
  { name: "زمین",   radius: 1,    orbit: 5.5, speed: 1,    color: 0x3b82f6, hasMoon: true },
  { name: "مریخ",   radius: 0.53, orbit: 6.8, speed: 0.53, color: 0xef4444 },
  { name: "مشتری",  radius: 3.5,  orbit: 9,  speed: 0.084, color: 0xd9a066 },
  { name: "زحل",    radius: 3,   orbit: 12, speed: 0.034, color: 0xe6d5a8, hasRing: true },
];`,
      },
      {
        title: "گام ۲ — ساخت سیاره با Group مداری",
        body: "راز مدار درست: یک OrbitGroup خالی در مرکز که می‌چرخد، و سیاره داخلش در فاصله orbit قرار می‌گیرد. چرخش گروه = حرکت مداری سیاره.",
        code: `const solarSystem = new THREE.Group();
scene.add(solarSystem);

function createPlanet(data) {
  const orbitGroup = new THREE.Group(); // این می‌چرخد

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius, 32, 32),
    new THREE.MeshStandardMaterial({ color: data.color, roughness: 0.8 })
  );
  planet.position.x = data.orbit; // فاصله از خورشید
  orbitGroup.add(planet);
  solarSystem.add(orbitGroup);

  // خط مدار — حلقه‌ای از نقاط
  const orbitLine = new THREE.Mesh(
    new THREE.RingGeometry(data.orbit - 0.02, data.orbit + 0.02, 128),
    new THREE.MeshBasicMaterial({
      color: 0x444466, side: THREE.DoubleSide, transparent: true, opacity: 0.4,
    })
  );
  orbitLine.rotation.x = Math.PI / 2;
  solarSystem.add(orbitLine);

  return { orbitGroup, planet, data };
}`,
      },
      {
        title: "گام ۳ — حلقه زحل و ماه زمین",
        body: "حلقه زحل: RingGeometry با متریال تکسچردار و چرخش. ماه زمین: یک Group فرزند دیگر داخل orbitGroup زمین.",
        code: `if (data.hasRing) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(data.radius * 1.4, data.radius * 2.2, 64),
    new THREE.MeshStandardMaterial({ color: 0xc9b287, side: THREE.DoubleSide })
  );
  ring.rotation.x = Math.PI / 2 - 0.3; // کمی مایل
  planet.add(ring);
}

if (data.hasMoon) {
  const moonPivot = new THREE.Group();
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xcccccc })
  );
  moon.position.x = 1.6;
  moonPivot.add(moon);
  planet.add(moonPivot); // ماه دور زمین می‌گردد
  planet.userData.moonPivot = moonPivot;
}`,
      },
      {
        title: "گام ۴ — خورشید درخشان",
        body: "خورشید نه MeshStandard است نه سایه‌پذیر: متریال emissive یا Basic + نورهای PointLight و Ambient برای روشن کردن سیاره‌ها.",
        code: `const sun = new THREE.Mesh(
  new THREE.SphereGeometry(2, 64, 64),
  new THREE.MeshBasicMaterial({ color: 0xffcc33 })
);
solarSystem.add(sun);

const sunlight = new THREE.PointLight(0xffffff, 200, 0, 2); // واحد فیزیکی
scene.add(sunlight);
scene.add(new THREE.AmbientLight(0xffffff, 0.15));

// درخشش خورشید با ذرات یا Bloom (فصل postprocessing)`,
      },
      {
        title: "گام ۵ — حلقه انیمیشن با زمان نسبی",
        body: "سرعت هر سیاره بر اساس speed واقعی نسبی‌اش. timeScale برای کنترل سرعت کل زمان بازی.",
        code: `let timeScale = 1; // با GUI تغییرش بده
const elapsed = () => clock.getElapsedTime() * timeScale;

function animate() {
  requestAnimationFrame(animate);
  const t = elapsed();

  planets.forEach(({ orbitGroup, planet, data }) => {
    // مدار: چرخش گروه با سرعت نسبی
    orbitGroup.rotation.y = t * data.speed * 0.2;
    // چرخش به دور خود
    planet.rotation.y += 0.01 * data.speed;
    if (planet.userData.moonPivot)
      planet.userData.moonPivot.rotation.y = t * 2;
  });

  controls.update();
  renderer.render(scene, camera);
}
animate();`,
      },
      {
        title: "گام ۶ — کلیک روی سیاره + دوربین سینمایی",
        body: "با raycaster سیاره کلیک‌شده را پیدا کن و دوربین را با lerp به سمتش بفرست. همین تعامل، پروژه را به اپلیکیشن آموزشی تبدیل می‌کند.",
        code: `window.addEventListener("click", (e) => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(
    planets.map((p) => p.planet)
  );
  if (hits.length) focusPlanet(hits[0].object);
});

function focusPlanet(planet) {
  target = planet; // در حلقه: camera.position.lerp(کنار سیاره، 0.05)
}`,
      },
    ],
};
