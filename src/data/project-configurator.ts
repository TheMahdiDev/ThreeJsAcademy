import type { Project } from "./projects";

export const projectConfigurator: Project =   {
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
};
