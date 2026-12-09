import type { LessonModule } from "./types";

export const modulesPart3: LessonModule[] = [
  {
    id: "14-shaders",
    title: "شیدرها و GLSL",
    description: "نوشتن کد مستقیم روی GPU: vertex shader، fragment shader و uniforms.",
    icon: "⚡",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "شیدر یعنی چه",
        minutes: 16,
        sections: [
          {
            paragraphs: [
              "شیدر یک تابع کوچک است که GPU برای هر vertex (vertex shader) یا هر پیکسل (fragment shader) به‌طور موازی اجرا می‌کند. چون میلیون‌ها اجرا همزمان اتفاق می‌افتد، افکت‌های شیدری (آب، آتش، نور نئون، موج) با هیچ روش CPU ای قابل مقایسه نیستند.",
              "زبان شیدر GLSL است و شبیه C: float ها، vec3 ها، توابع ریاضی. در Three.js ساده‌ترین راه ShaderMaterial است که کد vertex و fragment را به‌صورت رشته می‌گیرد. متغیرهای position، normal و uv به‌طور خودکار در vertex shader موجودند.",
              "Uniform ها متغیرهای اشتراکی بین جاوااسکریپت و GPU هستند: مثلاً زمان (uTime) را هر فریم آپدیت می‌کنی و شیدر انیمیشن می‌سازد. بین دو شیدر هم داده با varying ها منتقل می‌شود.",
            ],
            code: {
              title: "اولین ShaderMaterial",
              code: `import * as THREE from "three";

const vertexShader = \`
  uniform float uTime;
  varying vec3 vPosition;

  void main() {
    vPosition = position;
    // جابه‌جایی موجی هر vertex بر اساس موقعیت و زمان
    vec3 pos = position;
    pos.z += sin(position.x * 10.0 + uTime) * 0.1;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
\`;

const fragmentShader = \`
  varying vec3 vPosition;

  void main() {
    // رنگ بر اساس موقعیت — گرادیان روی سطح
    gl_FragColor = vec4(vPosition * 0.5 + 0.5, 1.0);
  }
\`;

const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms: {
    uTime: { value: 0 },
  },
});

// در حلقه انیمیشن:
// material.uniforms.uTime.value = clock.getElapsedTime();`,
            },
            warn: "در GLSL اعداد اعشاری همیشه باید ممیز داشته باشند: 1.0 نه 1. نوشتن 1 برای float خطای کامپایل می‌دهد.",
            tip: "برای فهمیدن بازتاب‌ها و مدل نورپردازی داخلی Three.js، سورس ShaderLib را مطالعه کن؛ همه متریال‌های داخلی هم شیدر هستند.",
          },
        ],
      },
    ],
  },
  {
    id: "15-postprocessing",
    title: "افکت‌های پس‌پردازش",
    description: "EffectComposer و افکت‌های Bloom، Vignette و noise — ظاهر سینمایی.",
    icon: "🎬",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "رندر با EffectComposer",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "در رندر معمولی، صحنه یک‌بار کشیده می‌شود و تمام. در پس‌پردازش، خروجی رندر به‌عنوان یک تکسچر به زنجیره‌ای از پاس‌ها (passes) داده می‌شود که هرکدام افکتی روی تصویر نهایی اعمال می‌کنند: glow روی بخش‌های روشن، تاری لبه‌ها، نویز فیلم، رنگ‌آمیزی.",
              "ساختار کار: به‌جای renderer.render(scene, camera) از composer.render() در حلقه انیمیشن استفاده کن. RenderPass اول صحنه را می‌کشد، سپس افکت‌ها و در انتها OutputPass که رنگ را به فضای sRGB درست تبدیل می‌کند.",
            ],
            code: {
              title: "Bloom سینمایی",
              code: `import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.6,   // strength — شدت درخشش
  0.3,   // radius — شعاع پخش
  0.8    // threshold — فقط چیزهای روشن‌تر از این بدرخشند
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass()); // آخرین پاس الزامی

// resize هم لازم است:
// composer.setSize(window.innerWidth, window.innerHeight);

function animate() {
  requestAnimationFrame(animate);
  composer.render(); // به‌جای renderer.render
}`,
            },
            tip: "برای اینکه فقط برخی اشیاء بدرخشند، از لایه‌ها استفاده کن: brightLayer با bloomSelective — یا رنگ اشیاء موردنظر را روشن‌تر از threshold نگه دار.",
          },
        ],
      },
    ],
  },
  {
    id: "16-performance",
    title: "بهینه‌سازی و پرفورمنس",
    description: "InstancedMesh، شمارش draw call، LOD و اندازه‌گیری درست FPS.",
    icon: "📈",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "InstancedMesh — هزاران شیء با یک فراخوانی",
        minutes: 14,
        sections: [
          {
            paragraphs: [
              "رندر ۱۰۰۰ Mesh جدا یعنی ۱۰۰۰ درخواست جدا از CPU به GPU (۱۰۰۰ draw call) — این نقطه شکست پرفورمنس است. InstancedMesh یک هندسه و یک متریال را هزاران بار با موقعیت/چرخش/مقیاس متفاوت در یک draw call می‌کشد.",
              "با setMatrixAt ماتریس هر نمونه را ست می‌کنی و instanceMatrix.needsUpdate = true می‌گویی. حتی می‌توانی رنگ هر نمونه را با setColorAt جدا کنی.",
            ],
            code: {
              title: "جنگل با یک درخواست",
              code: `const count = 5000;
const geometry = new THREE.ConeGeometry(0.2, 1, 6);
const material = new THREE.MeshStandardMaterial({ color: 0x22c55e });
const forest = new THREE.InstancedMesh(geometry, material, count);

const matrix = new THREE.Matrix4();
const position = new THREE.Vector3();
const rotation = new THREE.Euler();
const quaternion = new THREE.Quaternion();
const scale = new THREE.Vector3();

for (let i = 0; i < count; i++) {
  position.set((Math.random() - 0.5) * 50, 0, (Math.random() - 0.5) * 50);
  rotation.set(0, Math.random() * Math.PI * 2, 0);
  quaternion.setFromEuler(rotation);
  scale.setScalar(0.5 + Math.random());
  matrix.compose(position, quaternion, scale);
  forest.setMatrixAt(i, matrix);
}
forest.instanceMatrix.needsUpdate = true;
scene.add(forest); // یک draw call برای ۵۰۰۰ درخت!`,
            },
          },
        ],
      },
      {
        id: "l2",
        title: "اندازه‌گیری و کاهش هزینه",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "قبل از بهینه‌سازی، اندازه بگیر: با Stats.js (از سه addons) FPS و زمان فریم را ببین؛ با renderer.info.render.calls تعداد draw call ها و با renderer.info.memory.triangles تعداد مثلث‌های کشیده‌شده در فریم جاری را چک کن.",
              "کاهش‌دهنده‌های اصلی: (۱) تعداد vertex ها را با کاهش segments کم کن، (۲) متریال‌های مشترک بساز (هر متریال = یک کامپایل شیدر)، (۳) frustum culling را دست نزن ولی boundingSphere اشیاء بزرگ را چک کن، (۴) روی موبایل pixelRatio و سایه را کاهش بده، (۵) برای مدل‌های بزرگ از LOD استفاده کن که با فاصله، مدل سبک‌تر رندر می‌شود.",
            ],
            code: {
              title: "مانیتورینگ",
              code: `import { Stats } from "three/addons/libs/stats.module.js";
      const stats = new Stats();
      document.body.appendChild(stats.dom);

      function animate() {
      stats.begin();
      // ... رندر
      renderer.render(scene, camera);
      stats.end();
      requestAnimationFrame(animate);
      }

      console.log(renderer.info.render.calls);      // draw calls این فریم
      console.log(renderer.info.memory.triangles);  // مثلث‌های کشیده‌شده`,
            },
          },
        ],
      },
    ],
  },
  {
    id: "17-physics",
    title: "فیزیک با cannon-es",
    description: "گرانش، برخورد و واقع‌گرایی؛ موتور فیزیک محبوب وب سه‌بعدی.",
    icon: "🎾",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "دو دنیای موازی: بصری و فیزیکی",
        minutes: 16,
        sections: [
          {
            paragraphs: [
              "Three.js هیچ فیزیکی ندارد؛ فقط رندر می‌کند. برای فیزیک واقعی (گرانش، برخورد، جهش) موتوری مثل cannon-es را کنار Three.js می‌گذاری. دو دنیا موازی پیش می‌روند: دنیای فیزیکی با Body ها که قانون‌ها را رعایت می‌کنند، و دنیای بصری با Mesh ها که فقط هر فریم موقعیت را از دنیای فیزیکی کپی می‌گیرند.",
              "الگوی کد همیشه یکسان: هر جسم بصری یک Body شکل‌مشابه دارد (Sphere برای توپ، Box برای جعبه، Plane برای زمین). در حلقه انیمیشن، world.step() را صدا می‌زنی و بعد position/quaternion هر Body را به Mesh مربوطش منتقل می‌کنی.",
            ],
            code: {
              title: "توپ جهنده کامل",
              code: `import * as CANNON from "cannon-es";

// دنیای فیزیکی
const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.82, 0) });

// زمین ثابت
const groundBody = new CANNON.Body({
  mass: 0, // صفر = استاتیک، حرکت نمی‌کند
  shape: new CANNON.Plane(),
});
groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0); // صفحه رو به بالا
world.addBody(groundBody);

// توپ متحرک
const ballBody = new CANNON.Body({
  mass: 1,
  shape: new CANNON.Sphere(0.5),
  position: new CANNON.Vec3(0, 10, 0),
});
world.addBody(ballBody);

// در حلقه انیمیشن:
// world.step(1 / 60, delta, 3);
// ballMesh.position.copy(ballBody.position);
// ballMesh.quaternion.copy(ballBody.quaternion);`,
            },
            tip: "برای متریال‌های برخوردی (جهش، اصطکاک) از CANNON.Material و ContactMaterial استفاده کن؛ مثلاً restitution=0.8 برای توپ بسکتبال.",
          },
        ],
      },
    ],
  },
  {
    id: "18-r3f",
    title: "React Three Fiber",
    description: "همان Three.js با قدرت React: کامپوننت‌محور، hooks و اکوسیستم drei.",
    icon: "⚛️",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "چرا R3F",
        minutes: 14,
        sections: [
          {
            paragraphs: [
              "React Three Fiber یک رندرکننده React برای Three.js است: به‌جای imperative (scene.add و حافظه‌داری دستی)، با JSX اشیاء را اعلانی می‌سازی. بیش از ۳۴ هزار ستاره گیتهاب نشان می‌دهد این رویکرد به استاندارد اپلیکیشن‌های سه‌بعدی React تبدیل شده است.",
              "هر عضو Three.js به یک کامپوننت تبدیل می‌شود: <mesh>، <boxGeometry>، <meshStandardMaterial>. کلمات با حروف کوچک برای کلاس‌های Three.js، با حروف بزرگ برای کامپوننت‌های خودت. رویدادها هم React ای می‌شوند: onClick، onPointerOver مستقیم روی mesh کار می‌کنند — بدون نوشتن Raycaster دستی!",
              "کتابخانه drei (با بیش از ۱۰ هزار ستاره) برای R3F همان چیزی است که lodash برای JS: ده‌ها helper آماده مثل <OrbitControls>، <Environment>، <Float>، <Html>، <Text> و لودرهای مدل.",
            ],
            code: {
              title: "همان مکعب چرخان، این‌بار React ای",
              code: `npm install three @react-three/fiber @react-three/drei

// App.jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function SpinningCube() {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.y += delta; // همان منطق حلقه انیمیشن
  });
  return (
    <mesh ref={ref} onClick={() => console.log("کلیک شد!")}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#8b5cf6" />
    </mesh>
  );
}

export default function App() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 2]} intensity={2} />
      <SpinningCube />
      <OrbitControls />
    </Canvas>
  );
}`,
            },
            tip: "بخش بزرگ اکوسیستم R3F در ریپو pmndrs (shaders، فیزیک rapier با @react-three/rapier، محیط‌های environment آماده) است؛ بعد از این دوره حتماً آن را اکسپلور کن.",
          },
        ],
      },
    ],
  },
];
