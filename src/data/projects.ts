export interface ProjectStep {
  title: string;
  body: string;
  code?: string;
}

export interface Project {
  slug: string;
  title: string;
  emoji: string;
  level: string;
  hours: string;
  summary: string;
  inspiration: { name: string; url: string; stars: string; note: string };
  skills: string[];
  steps: ProjectStep[];
}

export const projects: Project[] = [
  {
    slug: "galaxy-generator",
    title: "کهکشان‌ساز ذرات",
    emoji: "🌌",
    level: "متوسط",
    hours: "۲-۳ ساعت",
    summary:
      "معروف‌ترین پروژه آموزشی Three.js دنیا: کهکشان مارپیچی با ۱۰۰ هزار ذره که با اسلایدرها شکلش را عوض می‌کنی. اثر درسی از Three.js Journey که در گیتهاب صدها نسخه بازسازی‌شده دارد.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "لیست awesome رسمی پروژه‌ها و منابع Three.js در گیتهاب — کهکشان‌ساز و صدها دمو دیگر اینجا فهرست شده‌اند.",
    },
    skills: ["BufferGeometry", "Particles", "MathUtils", "GUI"],
    steps: [
      {
        title: "گام ۱ — اسکلت پروژه",
        body: "پروژه Vite را می‌سازی و اسکلت استاندارد (scene، camera، renderer، controls) را راه می‌اندازی. برای راحتی، از یک پس‌زمینه تیره استفاده کن تا ذرات بدرخشند.",
        code: `import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color("#1a1025");

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 100
);
camera.position.set(3, 3, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;`,
      },
      {
        title: "گام ۲ — ساخت هندسه ذرات",
        body: "به‌جای یک هندسه آماده، BufferGeometry می‌سازیم و برای هر ذره یک موقعیت حساب می‌کنیم. منطق کهکشان: هر ذره در یک شعاع از مرکز، با انحراف زاویه‌ای که بازوهای مارپیچی را می‌سازد.",
        code: `const parameters = {
  count: 100000,
  size: 0.01,
  radius: 5,
  branches: 3,        // تعداد بازوهای مارپیچی
  spin: 1,            // پیچش بازوها
  randomness: 0.2,
};

const generateGalaxy = () => {
  const positions = new Float32Array(parameters.count * 3);
  const colors = new Float32Array(parameters.count * 3);

  const colorInside = new THREE.Color("#ff6030");
  const colorOutside = new THREE.Color("#1b3984");

  for (let i = 0; i < parameters.count; i++) {
    const i3 = i * 3;
    // شعاع این ذره از مرکز کهکشان
    const radius = Math.random() * parameters.radius;
    // کدام بازو + زاویه دوران در آن بازو
    const branchAngle =
      ((i % parameters.branches) / parameters.branches) * Math.PI * 2;
    const spinAngle = radius * parameters.spin;

    // پراکندگی تصادفی — قلب زیبایی کهکشان
    const random = () =>
      Math.pow(Math.random(), 3) *
      (Math.random() < 0.5 ? 1 : -1) *
      parameters.randomness *
      radius;

    positions[i3]     = Math.cos(branchAngle + spinAngle) * radius + random();
    positions[i3 + 1] = random();
    positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + random();

    // رنگ گرادیانی: مرکز گرم، حاشیه سرد
    const mixed = colorInside.clone().lerp(colorOutside, radius / parameters.radius);
    colors[i3] = mixed.r; colors[i3 + 1] = mixed.g; colors[i3 + 2] = mixed.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
};`,
      },
      {
        title: "گام ۳ — متریال و Points",
        body: "با PointsMaterial اشیاء را می‌کشیم. نکته مهم: additivity باعث می‌شود ذرات روی هم نور بدهند و قلب کهکشان به‌طور طبیعی بدرخشد.",
        code: `const material = new THREE.PointsMaterial({
  size: parameters.size,
  sizeAttenuation: true,
  depthWrite: false,   // چون ذرات ترتیب عمق ندارند
  blending: THREE.AdditiveBlending, // نور روی هم انباشته می‌شود
  vertexColors: true,
});

let points = new THREE.Points(generateGalaxy(), material);
scene.add(points);`,
      },
      {
        title: "گام ۴ — چرخش کهکشان در حلقه انیمیشن",
        body: "کهکشان را آرام بچرخان تا زنده شود. حتماً با delta ضرب کن تا روی هر دستگاهی سرعت یکسان باشد.",
        code: `const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  points.rotation.y += delta * 0.05;
  controls.update();
  renderer.render(scene, camera);
}
animate();`,
      },
      {
        title: "گام ۵ — پارامترهای زنده با GUI",
        body: "با lil-gui اسلایدر بگذار و کهکشان را زنده بازسازی کن — همان چیزی که این پروژه را از یک دمو به یک ابزار تبدیل می‌کند.",
        code: `import GUI from "lil-gui";
const gui = new GUI();

const regenerate = () => {
  points.geometry.dispose();
  material.dispose();
  scene.remove(points);
  points = new THREE.Points(generateGalaxy(), material);
  scene.add(points);
};

gui.add(parameters, "count", 1000, 200000, 1000).onFinishChange(regenerate);
gui.add(parameters, "size", 0.001, 0.05).onFinishChange(regenerate);
gui.add(parameters, "radius", 1, 12).onFinishChange(regenerate);
gui.add(parameters, "branches", 2, 10, 1).onFinishChange(regenerate);
gui.add(parameters, "spin", -3, 3).onFinishChange(regenerate);`,
      },
      {
        title: "گام ۶ — چالش‌های ادامه مسیر",
        body: "برای حرفه‌ای شدن: (۱) انیمیشن داخل شیدر با uTime تا هر ذره مستقل بچرخد؛ (۲) texture دایره‌ای برای ذرات به‌جای مربع؛ (۳) حالت‌های مارپیچی و حلقه‌ای. نسخه‌های شیدری این پروژه در awesome-threejs هست — بعد از بازسازی، ریپوها را مقایسه کن.",
      },
    ],
  },
  {
    slug: "earth-3d",
    title: "زمین سه‌بعدی با جوّ و ابر",
    emoji: "🌍",
    level: "متوسط",
    hours: "۳-۴ ساعت",
    summary:
      "کره زمین با تکسچرهای واقعی ناسا، لایه ابر متحرک، جوّ نورانی با شیدر، و شب-روز. پایه ده‌ها پروژه داشبورد و وب‌سایت.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "در بخش WebGL globe و earth پروژه‌های متعددی فهرست شده؛ این آموزش الگوی مشترک همه را آموزش می‌دهد.",
    },
    skills: ["Textures", "Shaders", "Atmosphere", "Space math"],
    steps: [
      {
        title: "گام ۱ — دریافت تکسچرها",
        body: "چهار تکسچر لازم داری: map رنگ زمین، bump/normal برای کوه‌ها، مشخصات ابر، و رنگ شب (lights). منابع رایگان: threejs.org/examples/textures/planets و سرویس NASA Blue Marble. همه را در پوشه public/textures بگذار.",
      },
      {
        title: "گام ۲ — کره زمین",
        body: "SphereGeometry با تکسچر رنگ. رزولوشن ۶۴×۶۴ برای یک زمین منفرد مناسب است.",
        code: `const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
const loader = new THREE.TextureLoader();

const earthMaterial = new THREE.MeshStandardMaterial({
  map: loader.load("/textures/earth_day.jpg"),
  bumpMap: loader.load("/textures/earth_bump.jpg"),
  bumpScale: 0.04,
  roughnessMap: loader.load("/textures/earth_roughness.jpg"),
  metalness: 0.1,
});
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);`,
      },
      {
        title: "گام ۳ — لایه ابر و جوّ",
        body: "ابر: یک کره کمی بزرگ‌تر با تکسچر ابر و شفافیت. جوّ: کره بازتر با ShaderMaterial که در لبه‌ها می‌درخشد (fresnel effect). این افکت ساده، تفاوت خیره‌کننده ایجاد می‌کند.",
        code: `// ابر — کره شفاف کمی بزرگ‌تر
const clouds = new THREE.Mesh(
  new THREE.SphereGeometry(1.01, 64, 64),
  new THREE.MeshStandardMaterial({
    alphaMap: loader.load("/textures/clouds_alpha.jpg"),
    transparent: true,
    opacity: 0.7,
  })
);
scene.add(clouds);

// جوّ — fresnel shader
const atmosphereMaterial = new THREE.ShaderMaterial({
  vertexShader: \`
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  \`,
  fragmentShader: \`
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
      gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
    }
  \`,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide, // از داخل بکش
  transparent: true,
});
const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.12, 64, 64),
  atmosphereMaterial
);
scene.add(atmosphere);`,
      },
      {
        title: "گام ۴ — نور خورشید و شب",
        body: "یک DirectionalLight به‌عنوان خورشید. برای چهره شب، تکسچر city lights را روی متریال emissiveMap بگذار تا شهرها در تاریکی بدرخشند.",
        code: `const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(5, 2, 3);
scene.add(sun);

// شب‌ها با lamp های شهرها
earthMaterial.emissiveMap = loader.load("/textures/earth_lights.jpg");
earthMaterial.emissive = new THREE.Color(0xffcc66);
earthMaterial.emissiveIntensity = 0.8;`,
      },
      {
        title: "گام ۵ — چرخش سیاره‌ای",
        body: "زمین هر شبانه‌روز یک دور کامل می‌چرخد؛ ابرها کمی سریع‌تر (باد). با delta این را فیزیکی نگه دار.",
        code: `const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  earth.rotation.y  += delta * 0.05;
  clouds.rotation.y += delta * 0.06; // ابر کمی سریع‌تر
  controls.update();
  renderer.render(scene, camera);
}
animate();`,
      },
      {
        title: "گام ۶ — بعدش چه",
        body: "پیشنهاد ادامه: ستاره‌های پس‌زمینه با Points، ماه در مدار، یا نشان دادن مختصات شهرها با raycasting روی کره (تبدیل lat/lon به xyz). همین مختصات پایه پروژه‌های tracking ماهواره است.",
      },
    ],
  },
  {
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
  },
  {
    slug: "racing-game",
    title: "بازی مسابقه‌ای با فیزیک",
    emoji: "🏎️",
    level: "پیشرفته",
    hours: "۸-۱۰ ساعت",
    summary:
      "الگوی پروژه مسابقه‌ای pmndrs: ماشین فیزیکی با cannon-es، پیست، کنترل کیبورد، بوست و شمارنده دور. پروژه ورود به دنیای بازی‌سازی سه‌بعدی.",
    inspiration: {
      name: "pmndrs/racing-game",
      url: "https://github.com/pmndrs/racing-game",
      stars: "۲.۲k+ ⭐",
      note: "بازی مسابقه‌ای متن‌باز رسمی تیم pmndrs — ساخته‌شده با React Three Fiber و فیزیک. این آموزش همان الگو را Vanilla می‌سازد.",
    },
    skills: ["cannon-es", "Input", "Game loop", "Camera follow"],
    steps: [
      {
        title: "گام ۱ — دو دنیا: فیزیک و گرافیک",
        body: "نصب cannon-es و ساخت World با گرانش. ماشین = یک Body جعبه‌ای؛ همه اجسام ثابت پیست = Body های استاتیک.",
        code: `import * as CANNON from "cannon-es";
import * as THREE from "three";

const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -20, 0) });

// ماشین
const carShape = new CANNON.Box(new CANNON.Vec3(0.9, 0.4, 1.6));
const carBody = new CANNON.Body({ mass: 180, shape: carShape });
carBody.position.set(0, 1, 0);
carBody.angularDamping = 0.6; // جلوگیری از چرخش بی‌وقفه
world.addBody(carBody);

// زمین استاتیک
const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
world.addBody(ground);`,
      },
      {
        title: "گام ۲ — کنترل کیبورد",
        body: "کلیدهای WASD را در یک state آبجکت نگه دار (نه در خود فیزیک). هر فریم بر اساس کلیدها نیرو اعمال کن.",
        code: `const keys = { forward: false, back: false, left: false, right: false };

window.addEventListener("keydown", (e) => setKey(e, true));
window.addEventListener("keyup", (e) => setKey(e, false));

function setKey(e, v) {
  switch (e.code) {
    case "KeyW": case "ArrowUp":    keys.forward = v; break;
    case "KeyS": case "ArrowDown":  keys.back = v;    break;
    case "KeyA": case "ArrowLeft":  keys.left = v;    break;
    case "KeyD": case "ArrowRight": keys.right = v;   break;
  }
}`,
      },
      {
        title: "گام ۳ — نیرو محور به ماشین (دوربین نسبت)",
        body: "راز ماشین‌های خوب: نیروی جلو/عقب در جهت جلوی ماشین اعمال می‌شود (نه محور جهانی)، و برای پیچیدن گشتاور (torque) حول محور Y.",
        code: `const forward = new CANNON.Vec3(0, 0, -1);
const engineForce = 1200;

function updateCarPhysics() {
  // جهت جلوی ماشین از کواترنیون بدنه
  const dir = carBody.quaternion.vmult(forward);

  if (keys.forward) carBody.applyForce(dir.scale(engineForce));
  if (keys.back)    carBody.applyForce(dir.scale(-engineForce * 0.6));

  // پیچ — گشتاور حول Y؛ فقط وقتی سرعت دارد منطقی است
  const speed = carBody.velocity.length();
  if (keys.left)  carBody.torque.y = 260 * Math.min(speed / 8, 1);
  if (keys.right) carBody.torque.y = -260 * Math.min(speed / 8, 1);
}`,
      },
      {
        title: "گام ۴ — مدل بصری ماشین",
        body: "بدنه + چهار چرخ با Mesh ها؛ هر فریم بدنه از فیزیک سینک می‌شود. چرخ‌ها می‌توانند فرزند بدنه باشند تا با آن بچرخند.",
        code: `const carMesh = new THREE.Group();

const body = new THREE.Mesh(
  new THREE.BoxGeometry(1.8, 0.8, 3.2),
  new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.6, roughness: 0.3 })
);
body.position.y = 0.4;
carMesh.add(body);

// چرخ‌ها
const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 16);
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
[
  [-0.9, 0.35, -1.1], [0.9, 0.35, -1.1],
  [-0.9, 0.35, 1.1],  [0.9, 0.35, 1.1],
].forEach(([x, y, z]) => {
  const wheel = new THREE.Mesh(wheelGeo, wheelMat);
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(x, y, z);
  carMesh.add(wheel);
});
scene.add(carMesh);`,
      },
      {
        title: "گام ۵ — دوربین دنبال‌کننده نرم",
        body: "دوربین همیشه پشت سر ماشین با فاصله ثابت و حرکت نرم (damp). فرمول: موقعیت هدف = موقعیت ماشین + جهت جلو × فاصله منفی.",
        code: `const cameraOffset = new THREE.Vector3(0, 4, -7);
const lookTarget = new THREE.Vector3();

function updateCamera(delta) {
  // جهت جلوی ماشین در دنیا
  const fwd = new THREE.Vector3(0, 0, -1)
    .applyQuaternion(carMesh.quaternion);

  const ideal = carMesh.position
    .clone()
    .add(fwd.clone().multiplyScalar(-7))
    .add(new THREE.Vector3(0, 4, 0));

  camera.position.x = THREE.MathUtils.damp(camera.position.x, ideal.x, 4, delta);
  camera.position.y = THREE.MathUtils.damp(camera.position.y, ideal.y, 4, delta);
  camera.position.z = THREE.MathUtils.damp(camera.position.z, ideal.z, 4, delta);

  lookTarget.copy(carMesh.position).add(fwd);
  camera.lookAt(lookTarget);
}`,
      },
      {
        title: "گام ۶ — پیست، بوست و HUD",
        body: "دیوارهای پیست را با Box استاتیک بساز (برخورد خودکار). پد بوست: تشخیص عبور ماشین از ناحیه و ضربه سرعت به velocity. HUD سرعت با DOM ساده.",
        code: `const boostZones = [{ x: 0, z: -20, r: 2 }];
let boostCooldown = 0;

function checkBoosts(delta) {
  boostCooldown -= delta;
  if (boostCooldown > 0) return;
  boostZones.forEach((z) => {
    const dx = carBody.position.x - z.x;
    const dz = carBody.position.z - z.z;
    if (Math.hypot(dx, dz) < z.r) {
      const dir = carBody.quaternion.vmult(forward);
      carBody.velocity.add(dir.scale(12)); // ضربه بوست
      boostCooldown = 2;
    }
  });
}

// HUD
document.querySelector("#speed").textContent =
  Math.round(carBody.velocity.length() * 3.6) + " km/h";`,
      },
      {
        title: "گام ۷ — مسیر حرفه‌ای",
        body: "نسخه‌های بعدی: دور شمار با نقاط چک، ریست با کلید R، صدا با Web Audio API، و بعد از تسلط، انتقال به نسخه React Three Fiber با @react-three/rapier — دقیقاً همان چیزی که ریپوی رسمی pmndrs/racing-game انجام داده.",
      },
    ],
  },
];
