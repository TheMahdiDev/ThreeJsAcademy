import type { LessonModule } from "./types";

export const modulesPart1: LessonModule[] = [
  {
    id: "0-javascript-essentials",
    title: "مرور JavaScript برای Three.js",
    description: "قبل از شروع، اطمینان پیدا کن که ابزارهای زبان را درست می‌شناسی؛ Three.js یک کتابخانه جاوااسکریپتی است و هر مفهوم این زبان داخل آن زندگی می‌کند.",
    icon: "🟨",
    level: "مبتدی",
    lessons: [
      {
        id: "l1",
        title: "آنچه واقعاً لازم داری",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "Three.js یک کتابخانه جاوااسکریپت است؛ یعنی هر وقت در کد Three.js گم شدی، مشکل معمولاً از خود زبان است نه از کتابخانه. در این درس فهرست دقیق مفاهیم زبان را مرور می‌کنیم که در ادامه دوره بارها لازمشان داری.",
              "مهم‌ترین‌ها: کلاس‌ها (چون Camera یا Mesh در Three.js کلاس هستند)، ماژول‌ها (import/export)، توابع پیکانی، template literal، spread، destructuring، حلقه‌ها و متد آرایه‌ها مثل map و filter، و مفهوم async/await برای لود کردن asset ها.",
            ],
            code: {
              title: "الگوهای پرتکرار",
              code: `// import — Three.js به‌صورت ماژول توزیع می‌شود
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// destructuring — جدا کردن مقادیر مفید
const { width, height } = { width: 800, height: 600 };

// تابع پیکانی و template literal
const format = (x, y, z) => \\`(\\${x}, \\${y}, \\${z})\\`;

// کلاس — پایه‌ی همه اشیاء Three.js
class Game {
  constructor(name) {
    this.name = name;
    this.score = 0;
  }
  addScore(points) {
    this.score += points;
    return this; // زنجیره‌سازی — همان کاری که add در Vector3 می‌کند
  }
}

// spread و آرایه‌ها
const positions = [0, 1, 2];
const merged = [...positions, 3, 4];`,
            },
          },
          {
            heading: "async/await — چرا برای Three.js حیاتی است",
            paragraphs: [
              "لود کردن یک مدل GLTF یا تکسچر زمان می‌برد؛ عملیات غیرهمزمان است. Loader های Three.js هم متد load با callback دارند و هم متد loadAsync با Promise. اگر Promise و await را بلد باشی، کد لودینگ را تمیز می‌نویسی و خطاها را با try/catch می‌گیری.",
            ],
            code: {
              title: "لود غیرهمزمان",
              code: `import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

// حالت callback (قدیمی‌تر)
loader.load("model.glb", (gltf) => scene.add(gltf.scene));

// حالت async (تمیزتر)
try {
  const gltf = await loader.loadAsync("model.glb");
  scene.add(gltf.scene);
} catch (err) {
  console.error("لود مدل ناموفق بود:", err);
}`,
            },
            tip: "اگر جایی از این مفاهیم در دوره دستت را بست، همان‌جا توقف کن، در منابع JS عمیق شو و برگرد؛ Three.js روی این پایه‌ها می‌نشیند.",
          },
        ],
      },
      {
        id: "l2",
        title: "Node، Vite و ساختار پروژه",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "برای پروژه‌های Three.js به یک dev server نیاز داری تا ماژول‌ها را درست سرو کند. Vite سریع‌ترین و ساده‌ترین انتخاب است و تقریباً همه دوره‌های معروف (از جمله Three.js Journey) روی آن بنا شده‌اند.",
              "ساختار پیشنهادی ساده است: یک فایل index.html با یک div که canvas داخلش قرار می‌گیرد، و یک فایل script.js (یا main.js) که همه منطق سه‌بعدی داخلش است. در این آکادمی همه کدها با فرض همین ساختار نوشته می‌شوند.",
            ],
            code: {
              title: "راه‌اندازی پروژه در ترمینال",
              code: `npm create vite@latest my-threejs-app -- --template vanilla
cd my-threejs-app
npm install three
npm run dev`,
            },
            warn: "از نسخه three با tag مشخص استفاده کن (مثلاً three@0.180.0) تا رفتار کدت با دوره همیشه یکسان بماند؛ API ها بین نسخه‌های minor هم ممکن است تغییر کنند.",
          },
        ],
      },
    ],
  },
  {
    id: "1-math-fundamentals",
    title: "ریاضیات سه‌بعدی (آنچه واقعاً لازم است)",
    description: "بدون فرار از ریاضی: بردار، ماتریس، درجه و رادیان و مثلثات — به اندازه‌ای که Three.js برایت معنا داشته باشد.",
    icon: "📐",
    level: "مبتدی",
    lessons: [
      {
        id: "l1",
        title: "بردار: قلب همه‌چیز",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "در فضای سه‌بعدی هر موقعیت و هر جهت با سه عدد (x، y، z) بیان می‌شود — این همان بردار است. در Three.js این مفهوم با کلاس THREE.Vector3 پیاده شده و تقریباً همه‌جا (موقعیت اشیاء، جهت نور، سرعت اجسام فیزیکی) با همین کلاس کار می‌کنی.",
              "دو کاربرد کاملاً متفاوت را از هم جدا کن: موقعیت (point) یعنی یک نقطه در فضا، و جهت (direction) یعنی برداری که معمولاً نرمال می‌شود (طولش ۱). متد normalize() بردار را بدون تغییر جهت، به طول ۱ می‌رساند.",
              "عملگرهایی که هر روز استفاده می‌کنی: add و sub برای جمع/تفریق برداری، multiplyScalar برای بزرگ/کوچک کردن، dot (ضرب داخلی) برای زاویه بین دو جهت، cross (ضرب خارجی) برای به‌دست آوردن بردار عمود، length و distanceTo برای فاصله، و lerp برای ترکیب نرم دو بردار.",
            ],
            code: {
              title: "Vector3 در عمل",
              code: `import * as THREE from "three";

const a = new THREE.Vector3(1, 2, 3);
const b = new THREE.Vector3(4, 5, 6);

// جمع برداری — مؤلفه به مؤلفه
a.add(b);                 // a اکنون (5, 7, 9)

// طول (اندازه) بردار
const len = new THREE.Vector3(3, 4, 0).length(); // 5  (فیثاغورس!)

// نرمال کردن — جهت حفظ می‌شود، طول ۱ می‌شود
const dir = new THREE.Vector3(10, 0, 0).normalize(); // (1, 0, 0)

// ضرب داخلی — برای فهمیدن زاویه بین دو جهت
const dot = dir.dot(new THREE.Vector3(0, 1, 0)); // 0 → عمود

// ضرب خارجی — برداری عمود بر هر دو بردار
const normal = new THREE.Vector3(1, 0, 0)
  .cross(new THREE.Vector3(0, 1, 0));        // (0, 0, 1)

// فاصله دو نقطه
const d = a.distanceTo(b);`,
            },
            tip: "add، sub و normalize شیء را در جا تغییر می‌دهند (mutate). اگر نسخه اصلی را لازم داری، اول clone() کن یا از متدهای ویژه‌ای مثل addScaledVector با مقادیر منفی استفاده کن.",
          },
          {
            heading: "درجه و رادیان",
            paragraphs: [
              "ما انسان‌ها با درجه فکر می‌کنیم (زاویه ۹۰ درجه)، اما Three.js همه‌جا با رادیان کار می‌کند. یک دور کامل ۲π رادیان است؛ یعنی ۳۶۰ درجه ≈ ۶.۲۸ رادیان. چرخش چرخ فلک با rotation.y = Math.PI یعنی نصف دور = ۱۸۰ درجه.",
              "هر وقت خواستی از درجه به رادیان تبدیل کنی از THREE.MathUtils استفاده کن تا لازم نباشد فرمول (deg × π / 180) را خودت بنویسی.",
            ],
            code: {
              title: "MathUtils",
              code: `THREE.MathUtils.degToRad(90);  // 1.5707... (π/2)
THREE.MathUtils.radToDeg(Math.PI); // 180

// lerp — بین دو عدد/رنگ/بردار به‌صورت نرم حرکت کن
THREE.MathUtils.lerp(0, 100, 0.5); // 50

// clamp — عدد را داخل بازه نگه دار
THREE.MathUtils.clamp(120, 0, 100); // 100`,
            },
          },
        ],
      },
      {
        id: "l2",
        title: "ماتریس‌ها و دوران با Quaternion",
        minutes: 14,
        sections: [
          {
            paragraphs: [
              "هر شیء سه‌بعدی در GPU با یک ماتریس ۴×۴ نشان داده می‌شود که سه چیز را یک‌جا جمع می‌کند: موقعیت، دوران و مقیاس. خوشبختانه Three.js این ماتریس را از position، rotation و scale که خودت تنظیم می‌کنی به‌طور خودکار می‌سازد (متد updateMatrixWorld).",
              "دوران با Euler (سه زاویه x، y، z) شهودی است اما یک مشکل کلاسیک دارد: Gimbal Lock، که در آن دو محور چرخش روی هم می‌افتند و کنترل از دست می‌رود. راه‌حل استاندارد صنعت، Quaternion است — نمایشی چهارمؤلفه‌ای از دوران که همیشه پایدار است.",
              "در عمل: برای تنظیم دوران ساده از rotation استفاده کن؛ برای دوران بین دو جهت (مثل دوربین که آرام به هدف برمی‌گردد) و برای ترکیب دوران‌های پیچیده از Quaternion با متدهایی مثل setFromAxisAngle و slerp استفاده کن.",
            ],
            code: {
              title: "دوران عملی",
              code: `const mesh = new THREE.Mesh(geometry, material);

// راه ساده — Euler
mesh.rotation.y = Math.PI / 4; // ۴۵ درجه

// راه حرفه‌ای — چرخش ۹۰ درجه حول محور Y با کواترنیون
const q = new THREE.Quaternion()
  .setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
mesh.quaternion.copy(q);

// میان‌یابی نرم بین دو دوران (مثلاً برای دوربین)
mesh.quaternion.slerp(targetQuaternion, 0.1);`,
            },
            tip: "ترتیب پیش‌فرض محورهای Euler در Three.js برابر رشته 'XYZ' است؛ یعنی اول دوران حول X اعمال می‌شود، بعد Y و بعد Z. این ترتیب با mesh.rotation.order قابل تغییر است.",
          },
        ],
      },
    ],
  },
  {
    id: "2-introduction",
    title: "شروع کار با Three.js",
    description: "از «WebGL چیست» تا رندر اولین مکعب: Scene، Camera، Renderer و تنظیم سایز.",
    icon: "🚀",
    level: "مبتدی",
    lessons: [
      {
        id: "l1",
        title: "WebGL چیست و Three.js چه مشکلی را حل می‌کند",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "WebGL یک API استاندارد مرورگر است که به جاوااسکریپت اجازه می‌دهد مستقیم روی GPU بکشد — با دستورات پایه‌ای مثل «این لیست مثلث‌ها را با این شیدرها بکش». نوشتن مستقیم WebGL مثل اسمبلی‌نویسی است: چند صد خط فقط برای یک مکعب در حال چرخش.",
              "Three.js (ساخته Mr.doob از سال ۲۰۱۰) روی WebGL یک لایه انتزاع می‌گذارد: به‌جای بافر و شیدر خام، با مفاهیم درست و ساخت‌یافته مثل Scene، Mesh، Material و Camera کار می‌کنی. این کتابخانه متن‌باز با بیش از صد هزار ستاره گیتهاب، استاندارد دوفاکتوی وب سه‌بعدی است.",
              "مفاهیم کلیدی که در ادامه دوره همیشه پیش تو هستند: صحنه (Scene) دنیای توست، دوربین (Camera) زاویه دید، رندرکننده (Renderer) پل بین صحنه و GPU، و Mesh ترکیب هندسه (شکل) با متریال (ظاهر).",
            ],
            list: [
              "Scene — کانتینر همه اشیاء، نورها و دوربین‌ها",
              "Camera — PerspectiveCamera یا OrthographicCamera",
              "Renderer — WebGLRenderer که هر فریم صحنه را می‌کشد",
              "Mesh — هندسه + متریال = شیء قابل دیدن",
            ],
          },
        ],
      },
      {
        id: "l2",
        title: "اولین صحنه — ۳۰ خط کد",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "زمان رندر کردن! این نمونه «Hello World» سه‌بعدی است و همه دوره روی همین اسکلت بنا می‌شود. الگو همیشه سه مرحله است: (۱) ساخت صحنه و دوربین و رندرکننده، (۲) ساخت اشیاء و اضافه‌کردن به صحنه، (۳) حلقه رندر.",
            ],
            code: {
              title: "main.js — اولین صحنه",
              code: `import * as THREE from "three";

// ۱) صحنه، دوربین، رندرکننده
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,                                    // fov: زاویه دید عمودی
  window.innerWidth / window.innerHeight, // aspect نسبت تصویر
  0.1,                                   // near: نزدیک‌ترین فاصله رندر
  100                                    // far: دورترین فاصله رندر
);
camera.position.z = 5; // دوربین به‌طور پیش‌فرض در مرکز است؛ عقبش ببر

const renderer = new THREE.WebGLRenderer({
  antialias: true, // لبه‌های نرم
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // canvas به صفحه اضافه می‌شود

// ۲) اولین شیء: هندسه + متریال = Mesh
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x8b5cf6 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// ۳) حلقه رندر
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();`,
            },
            warn: "MeshBasicMaterial به نور حساس نیست؛ برای دیدن افکت نور باید بعداً MeshStandardMaterial یا MeshLambertMaterial را با نور ترکیب کنی.",
          },
          {
            heading: "resize و ابعاد درست",
            paragraphs: [
              "اگر پنجره را تغییر اندازه دهی، صحنه کشیده می‌شود چون renderer و aspect دوربین از اندازه قدیمی خبر ندارند. گوش دادن به رویداد resize و به‌روزرسانی سه چیز ضروری است: سایز رندرکننده، aspect دوربین و متد updateProjectionMatrix.",
            ],
            code: {
              title: "handle resize",
              code: `window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});`,
            },
            tip: "setPixelRatio را محدود به ۲ کن؛ روی گوشی‌های با DPR بالا (مثل ۳ یا ۴) اگر محدود نکنی، GPU خودش را می‌کشد و FPS سقوط می‌کند.",
          },
        ],
      },
    ],
  },
  {
    id: "3-cameras",
    title: "دوربین‌ها",
    description: "دو دوربین اصلی Three.js، پارامترهای فراتوم و ترفندهای دوربین حرفه‌ای.",
    icon: "🎥",
    level: "مبتدی",
    lessons: [
      {
        id: "l1",
        title: "PerspectiveCamera — دوربین دنیای واقعی",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "PerspectiveCamera همان‌طور که چشم انسان کار می‌کند: هرچه چیزی دورتر باشد کوچک‌تر دیده می‌شود. چهار پارامتر دارد که هرکدام مهم‌اند: fov زاویه دید عمودی بر حسب درجه (مقدار معمول بازی‌ها بین ۵۰ تا ۷۵)، aspect نسبت عرض به ارتفاع تصویر، near و far فاصله‌های برش (clipping).",
              "near و far را جادویی تنظیم کن، نه با حداکثر مقدار! بازه بزرگ near..far باعث ناهماهنگی عمق (z-fighting) می‌شود چون دقت بافر عمق در آن بازه پخش می‌شود. برای صحنه یک اتاق، near=0.1 و far=100 کافی است؛ برای صحنه فضایی far=2000 منطقی است.",
            ],
            code: {
              title: "تنظیم دقیق دوربین",
              code: `const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);
camera.position.set(3, 3, 8);
camera.lookAt(0, 0, 0); // حالا دوربین به مرکز صحنه نگاه می‌کند`,
            },
            tip: "lookAt در ابتدا یک‌بار صدا بزن یا بعد از هر تغییر موقعیت دوربین؛ این متد جهت دوربین را به سمت نقطه هدف می‌چرخاند.",
          },
        ],
      },
      {
        id: "l2",
        title: "OrthographicCamera — دوربین فنی",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "OrthographicCamera دور نیست و نزدیک ندارد: همه اشیاء با هر فاصله‌ای یک اندازه کشیده می‌شوند. پارامترهایش به‌جای fov و aspect، چپ/راست/بالا/پایینِ حجم دید هستند. برای بازی‌های دوبعدی‌گونه، نقشه‌های ایزومتریک و ابزارهای طراحی (مثل خود ادیتور Blender در نمای ortographic) استفاده می‌شود.",
            ],
            code: {
              title: "دوربین ایزومتریک",
              code: `const aspect = window.innerWidth / window.innerHeight;
      const viewSize = 10; // ارتفاع حجم دید

      const camera = new THREE.OrthographicCamera(
      -viewSize * aspect / 2, // left
      viewSize * aspect / 2, // right
      viewSize / 2,          // top
      -viewSize / 2,          // bottom
      0.1, 100
      );
      camera.position.set(10, 10, 10);
      camera.lookAt(0, 0, 0); // زاویه ایزومتریک کلاسیک`,
            },
          },
        ],
      },
    ],
  },
  {
    id: "4-transforms",
    title: "ترنسفورم‌ها و سلسله‌مراتب",
    description: "position، rotation، scale و قدرت والد-فرزند؛ سنگ‌بنای هر صحنه غیرقابل تحریر.",
    icon: "🎯",
    level: "مبتدی",
    lessons: [
      {
        id: "l1",
        title: "Object3D — همه از یک ریشه",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "Mesh، Light، Camera و حتی خود Scene همگی از کلاس Object3D به ارث می‌رسند؛ یعنی همه‌شان position، rotation و scale دارند و می‌توانند فرزند باشند. Scene در واقع فقط یک Object3D ریشه است که renderer آن را رندر می‌کند.",
              "transform اشیاء نسبت به والدشان است نه دنیا. اگر یک فرزند را در مختصات (1,0,0) بگذاری و والدش را به (5,0,0) ببری، فرزند در دنیا در (6,0,0) قرار می‌گیرد. متد getWorldPosition و getWorldDirection همین مختصات جهانی را برایت حساب می‌کنند.",
            ],
            code: {
              title: "گروه‌بندی — الگوی سیاره و قمر",
              code: `const planetSystem = new THREE.Group();
scene.add(planetSystem);

const planet = new THREE.Mesh(
  new THREE.SphereGeometry(1, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0x3b82f6 })
);
planetSystem.add(planet); // سیاره در مرکز سیستم

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(0.3, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xd1d5db })
);
moon.position.x = 2; // فاصله از سیاره
planetSystem.add(moon);

// در حلقه انیمیشن:
// planetSystem.rotation.y += 0.01; → کل سیستم می‌چرخد
// moon.rotation.y += 0.05;        → قمر دور سیاره می‌گردد`,
            },
            tip: "scale با اعداد نسبی کار می‌کند: scale.set(2,2,2) یعنی دو برابر؛ مقادیر منفی آینه می‌سازند و صفر، شیء را فرو می‌ریزد (هندسه معتبر نمی‌ماند).",
          },
        ],
      },
      {
        id: "l2",
        title: "چرخش، ترتیب محورها و به‌روزرسانی ماتریس",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "چرخش‌ها جابه‌جا نیستند: اول چرخاندن حول X و بعد Y با چرخاندن حول Y و بعد X فرق دارد. ترتیب پیش‌فرض 'XYZ' است و با rotation.order قابل تغییر است. اگر چنین چرخش‌های ترکیبی لازم داری و رفتار عجیب دیدی، اول ترتیب محورها را بررسی کن.",
              "ماتریس جهانی هر شیء فقط وقتی به‌روز است که صحنه رندر شود یا خودت updateMatrixWorld() صدا بزنی. اگر بین دو رندر به مختصات جهانی نیاز داری، این متد را دستی صدا بزن تا getWorldPosition مقدار تازه بدهد.",
            ],
            code: {
              title: "مختصات جهانی",
              code: `parent.position.set(5, 0, 0);
      child.position.set(1, 0, 0);
      scene.add(parent);
      parent.add(child);

      // ماتریس‌ها هنوز قدیمی‌اند؛ به‌روزرسانی لازم است
      parent.updateMatrixWorld(true);

      const worldPos = new THREE.Vector3();
      child.getWorldPosition(worldPos);
      console.log(worldPos); // (6, 0, 0)`,
            },
          },
        ],
      },
    ],
  },
  {
    id: "5-geometry",
    title: "هندسه‌ها",
    description: "از BoxGeometry تا BufferGeometry دستی؛ درون هندسه در Three.js چه خبر است.",
    icon: "🔷",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "هندسه‌های آماده",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "Three.js ده‌ها هندسه آماده دارد که همگی از BufferGeometry به ارث می‌رسند: BoxGeometry، SphereGeometry، PlaneGeometry، CylinderGeometry، ConeGeometry، TorusGeometry، TorusKnotGeometry و بیشتر. هرکدام پارامترهای دقت (تعداد قطعات/segments) دارند که مستقیم روی تعداد vertex ها و پرفورمنس اثر می‌گذارد.",
              "دقت را صرفه‌جویی‌وار انتخاب کن: یک SphereGeometry(1, 64, 64) برای توپ فوتبال جذاب است اما برای صد توپ دور صحنه یک فاجعه پرفورمنس است. قانون سرانگشتی: sphere با ۳۲ segment معمولاً از هر زاویه کروی به نظر می‌رسد.",
            ],
            code: {
              title: "چند هندسه محبوب",
              code: `new THREE.BoxGeometry(width, height, depth);
new THREE.SphereGeometry(radius, widthSegments, heightSegments);
new THREE.PlaneGeometry(width, height);        // صفحه تخت — زمین‌ها
new THREE.TorusGeometry(radius, tube, radialSeg, tubularSeg);
new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSeg);

// آمار یک هندسه را ببین:
const geo = new THREE.BoxGeometry(1, 1, 1);
console.log(geo.attributes.position.count); // 24 vertex
console.log(geo.index.count);               // 36 ایندکس (۱۲ مثلث)`,
            },
            tip: "BoxGeometry با وجود ۸ گوشه، ۲۴ vertex دارد چون هر وجه برای نور و UV به vertex های مستقل نیاز دارد؛ سه vertex با نرمال‌های متفاوت نمی‌توانند مشترک باشند.",
          },
        ],
      },
      {
        id: "l2",
        title: "BufferGeometry — هندسه دست‌ساز",
        minutes: 18,
        sections: [
          {
            paragraphs: [
              "هر هندسه در Three.js در نهایت مجموعه‌ای از آرایه‌های شناور (Float32Array) است: attribute position مختصات هر vertex، attribute normal بردار عمود سطح برای نورپردازی، و attribute uv مختصات تکسچر. با BufferGeometry می‌توانی این آرایه‌ها را خودت بنویسی و هر شکلی که خواستی بسازی.",
              "مثال کلاسیک: مثلث. سه نقطه در یک بعدی... نه، در سه‌تایی‌ها: آرایه position با ۹ عدد (سه vertex با سه مختصات). بدون ایندکس، هر سه vertex یک مثلث می‌سازند.",
            ],
            code: {
              title: "ساخت مثلث از صفر",
              code: `const geometry = new THREE.BufferGeometry();

const positions = new Float32Array([
  0, 0, 0,     // vertex 1
  1, 0, 0,     // vertex 2
  0, 1, 0,     // vertex 3
]);

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3) // 3 عدد برای هر vertex
);

// برای نور واقعی باید normal هم ست شود؛ یا:
geometry.computeVertexNormals();

const mesh = new THREE.Mesh(
  geometry,
  new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
);
scene.add(mesh);`,
            },
            warn: "تعداد داخل BufferAttribute(positions, 3) یعنی هر vertex چند عدد دارد (itemSize). اگر ۲ بدهی، Three.js آن را هندسه دوبعدی فرض می‌کند.",
            tip: "برای دیدن کار GPU، از geometry.computeBoundingSphere() استفاده کن تا محدوده هندسه حساب شود؛ frustum culling بر اساس همین محدوده است.",
          },
        ],
      },
    ],
  },
  {
    id: "6-materials",
    title: "متریال‌ها",
    description: "ظاهر اشیاء: از Basic تا Physical، تفاوت هزینه‌ها و منطق PBR.",
    icon: "🎨",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "دوره تکامل متریال",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "متریال تعیین می‌کند یک هندسه چطور رنگ، نور و بازتاب را پردازش کند. از ساده به پیچیده: MeshBasicMaterial (هیچ‌وقت نور را نمی‌بیند — همیشه رنگ تخت)، MeshLambertMaterial (فقط نور پخش‌شده diffuse، ارزان)، MeshPhongMaterial (بازتاب براق specular)، MeshStandardMaterial (مدل PBR کامل — استاندارد صنعت)، و MeshPhysicalMaterial (Standard + شیشه، لاک، transmission و فیزیک واقعی‌تر).",
              "MeshStandardMaterial دو پارامتر کلیدی دارد: metalness (۰=پلاستیک/سفال، ۱=فلز) و roughness (۰=آینه براق، ۱=مات کامل). این دو عدد به‌همراه نور محیط (environment) کل ظاهر مدرن صحنه‌ات را می‌سازند.",
            ],
            code: {
              title: "مقایسه متریال‌ها",
              code: `// ارزان — به نور واکنش ندارد
new THREE.MeshBasicMaterial({ color: 0x8b5cf6 });

// با نور، سایه‌پذیر و ارزان — برای سطوح مات
new THREE.MeshLambertMaterial({ color: 0x22c55e });

// براقی کلاسیک (سایه دور نقطه نور)
new THREE.MeshPhongMaterial({
  color: 0x3b82f6,
  shininess: 100,
});

// استاندارد PBR — انتخاب پیش‌فرض دنیای واقعی
new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.9,   // فلزی
  roughness: 0.15,  // براق
});

// شیشه واقعی
new THREE.MeshPhysicalMaterial({
  transmission: 1,      // عبور نور
  thickness: 0.5,
  roughness: 0.05,
});`,
            },
            tip: "قانون عملکردی: هرچه به Standard و Physical نزدیک‌تر شوی، GPU هزینه بیشتری می‌دهد. برای UI های درون‌صحنه یا عناصر تخت، Basic کافی است.",
          },
        ],
      },
      {
        id: "l2",
        title: "wireframe، side و سایر سوئیچ‌های مفید",
        minutes: 8,
        sections: [
          {
            paragraphs: [
              "سه گزینه که بارها استفاده می‌شوند: wireframe (ساختار مثلثی را نشان می‌دهد — عالی برای دیباگ هندسه)، side (کدام سمت‌ها رندر شوند؛ پیش‌فرض FrontSide است و برای شفاف‌ها یا هندسه‌های باز مثل صفحه معمولاً DoubleSide لازم است)، و transparent/opacity برای شفافیت.",
              "شفافیت هزینه دارد: اشیاء transparent بعد از opaque ها در یک پاس جدا رندر می‌شوند و مرتب‌سازی‌شان برای دوربین گران است. در صحنه‌های شلوغ، تلاش کن تعداد متریال‌های transparent را کم نگه داری.",
            ],
            code: {
              title: "دیباگ با wireframe",
              code: `const debugMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,       // ساختار مثلث‌ها را ببین
      });

      const glass = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide, // پشت صفحه هم کشیده شود
      });`,
            },
          },
        ],
      },
    ],
  },
  {
    id: "7-textures",
    title: "تکسچرها",
    description: "تصویر روی هندسه: TextureLoader، repeat، wrap، فیلترینگ و رنگ فضایی sRGB.",
    icon: "🖼️",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "لود و اعمال تکسچر",
        minutes: 14,
        sections: [
          {
            paragraphs: [
              "تکسچر یک تصویر است که روی سطح هندسه (با کمک مختصات UV) می‌نشیند. مسیر کار همیشه یکسان: TextureLoader تصویر را لود می‌کند، تکسچر را به خاصیتی از متریال می‌دهی (map برای رنگ اصلی، normalMap برای ناهمواری جعلی، roughnessMap و ...) و Three.js بقیه کار را می‌کند.",
              "یک نکته‌ی رنگی حیاتی: تصاویر رنگی (map) باید colorSpace آن‌ها روی THREE.SRGBColorSpace باشد تا رنگ‌ها درست نمایش داده شوند؛ تکسچرهای داده‌ای مثل normalMap این‌طور نیستند. TextureLoader این را برای تصویر معمولی خودکار می‌کند، اما اگر تکسچر را با GLTF یا روش دیگری گرفتی، دستی چک کن.",
            ],
            code: {
              title: "تکسچر کامل با تکرار",
              code: `import * as THREE from "three";

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load("/textures/brick.png", () => {
  console.log("تکسچر لود شد");
});

// تکرار روی سطح
texture.wrapS = THREE.RepeatWrapping; // تکرار افقی
texture.wrapT = THREE.RepeatWrapping; // تکرار عمودی
texture.repeat.set(4, 4);

// کیفیت در نمای مایل (کف‌ها و دیوارها)
texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

const material = new THREE.MeshStandardMaterial({
  map: texture,
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), material);
floor.rotation.x = -Math.PI / 2; // صفحه را افقی کن
scene.add(floor);`,
            },
            tip: "برای زمین/کف، tiling با RepeatWrapping به‌جای یک تکسچر غول‌آسا هم پرفورمنس را نجات می‌دهد هم کیفیت را.",
          },
        ],
      },
      {
        id: "l2",
        title: "فیلترینگ، mipmap و عملکرد",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "وقتی تکسچر از نزدیک یا زاویه‌دار دیده می‌شود، GPU باید تصمیم بگیرد هر پیکسل صفحه از کدام پیکسل تکسچر بیاید. minFilter و magFilter این تصمیم را می‌گیرند؛ مقادیر رایج NearestFilter (پیکسلی، سریع، زشت در دور) و LinearFilter (نرم). mipmap نسخه‌های کوچک‌شده تکسچر هستند که برای فاصله‌های دور ساخته می‌شوند و پیش‌فرض فعال‌اند — خاموششان نکن مگر با دلیل.",
              "اندازه تکسچر باید توان ۲ باشد (256، 512، 1024، 2048) تا mipmap درست ساخته شود. تصویر ۱۰۲۳×۱۰۲۳ مشکل می‌سازد؛ تصویر ۱۰۲۴×۱۰۲۴ عالی است. فشرده‌سازی با فرمت‌های KTX2 برای اپلیکیشن جدی حرف اول را می‌زند.",
            ],
            code: {
              title: "سبک پیکسلی",
              code: `texture.magFilter = THREE.NearestFilter; // نزدیک: پیکسلی (سبک بازی‌های رترو)
      texture.minFilter = THREE.NearestFilter; // دور: بدون blur
      texture.generateMipmaps = false;         // mipmap لازم نیست — حجم حافظه کمتر`,
            },
            warn: "generateMipmaps را فقط وقتی خاموش کن که minFilter نیازی به mipmap نداشته باشد، وگرنه در فاصله‌های دور نویز شدید می‌بینی.",
          },
        ],
      },
    ],
  },
];
