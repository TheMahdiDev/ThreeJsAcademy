import type { LessonModule } from "./types";

export const modulesPart2: LessonModule[] = [
  {
    id: "8-lights",
    title: "نور و سایه",
    description: "انواع نور، سایه‌های واقعی و ترفند دو-نوره که صحنه‌های سینمایی می‌سازد.",
    icon: "💡",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "پنج نوع نور که باید بشناسی",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "AmbientLight نور برابر از همه جهات است — هزینه صفر دارد اما عمق نمی‌سازد و فقط سطح پایین روشنایی می‌دهد. DirectionalLight خورشید است: پرتوهای موازی با یک جهت واحد که شدتشان با فاصله کم نمی‌شود و سایه‌های تمیز می‌سازد. PointLight لامپ است: از یک نقطه در همه جهات می‌تابد با افت شدت بر اساس فاصله.",
              "SpotLight چراغ‌قوه است: مخروط نور با زاویه و جهت مشخص، مناسب صحنه‌های تئاتری. HemisphereLight ترکیبی از نور آسمان (بالا) و نور زمین (پایین) است و برای فضاهای باز خیلی طبیعی از آب درمی‌آید — و ارزان است.",
            ],
            code: {
              title: "الگوی نورپردازی سه‌نوره",
              code: `// نور پایه — همه‌جا روشنایی ملایم
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambient);

// نور اصلی (خورشید) — سایه می‌سازد
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(5, 8, 3);
sun.castShadow = true;
scene.add(sun);

// نور پرکننده آبی از سمت مقابل — عمق سینمایی
const fill = new THREE.DirectionalLight(0x6366f1, 0.6);
fill.position.set(-5, 3, -3);
scene.add(fill);

// متریال‌ها باید به نور حساس باشند
const material = new THREE.MeshStandardMaterial({ color: 0xd4d4d8 });`,
            },
            warn: "از نسخه r155 به بعد، شدت نورها (intensity) در حالت useLegacyLights=false با واحد فیزیکی (candela/lux) کار می‌کند؛ اگر صحنه‌ات از دوره‌ای دیگر تاریک یا روشن به نظر رسید، اول intensity ها را چک کن.",
          },
        ],
      },
      {
        id: "l2",
        title: "سایه‌های واقعی",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "سایه در Three.js سه‌مرحله‌ای فعال می‌شود: (۱) renderer.shadowMap.enabled = true؛ (۲) روی اسب‌بازی‌ها (منبع سایه) castShadow=true و روی سطح‌ها receiveShadow=true؛ (۳) تنظیم خوب دوربین سایه برای DirectionalLight که یک کادر (فراستوم) حول ناحیه سایه‌دار تعریف می‌کند.",
              "دوربین سایه پیش‌فرض خیلی کوچک است (حدود ۵×۵). اگر سایه‌ها بی‌دلیل قطع می‌شوند، مشکل همین است: با light.shadow.camera.left/right/top/bottom محدوده را بزرگ کن. کیفیت با mapSize (مثلاً ۱۰۲۴ یا ۲۰۴۸) تنظیم می‌شود — بزرگ‌تر یعنی سایه نرم‌تر و هزینه GPU بیشتر.",
            ],
            code: {
              title: "سایه تمیز",
              code: `renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap; // سایه نرم

      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 30;
      sun.shadow.camera.left = -10;
      sun.shadow.camera.right = 10;
      sun.shadow.camera.top = 10;
      sun.shadow.camera.bottom = -10;
      sun.shadow.bias = -0.0005; // رفع سایه‌های خط‌دار (shadow acne)

      mesh.castShadow = true;      // این شیء سایه می‌اندازد
      ground.receiveShadow = true; // روی این سطح سایه می‌افتد`,
            },
            tip: "سایه گران‌ترین ویژگی رندر است. روی موبایل mapSize را به ۱۰۲۴ یا ۵۱۲ کاهش بده و فقط به منبع نور اصلی castShadow بده.",
          },
        ],
      },
    ],
  },
  {
    id: "9-loading-assets",
    title: "بارگذاری مدل‌ها و Asset ها",
    description: "GLTFLoader، فشرده‌سازی DRACO و مدیریت پیشرفت لود با LoadingManager.",
    icon: "📦",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "GLTF — استاندارد وب سه‌بعدی",
        minutes: 14,
        sections: [
          {
            paragraphs: [
              "فرمت glTF (با پسوند .gltf یا نسخه باینری .glb) را Khronos Group (همان‌هایی که WebGL را ساختند) استاندارد کرده و «JPEG دنیای سه‌بعدی» نامیده می‌شود: سبک، سریع، با پشتیبانی کامل از متریال PBR و انیمیشن. هر مدل دیگری که پیدا کردی (OBJ، FBX، STL) بهتر است اول به GLTF تبدیل شود.",
              "GLTFLoader متد load می‌دهد که در callback یک آبجکت gltf تحویل می‌گیرد؛ gltf.scene همان درخت اشیاء مدل است که می‌توانی مستقیم به صحنه اضافه کنی. در همان callback می‌توانی traverse کنی و برای هر mesh خاصیت‌ها را تنظیم کنی (مثلاً فعال کردن سایه).",
            ],
            code: {
              title: "لود مدل GLTF",
              code: `import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

loader.load(
  "/models/robot.glb",
  (gltf) => {
    const model = gltf.scene;
    model.scale.setScalar(0.5); // مدل‌ها اغلب در مقیاس‌های متفاوت‌اند
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    scene.add(model);

    // انیمیشن‌های مدل (اگر داشته باشد)
    mixer = new THREE.AnimationMixer(model);
    gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
  },
  (progress) => {
    console.log(\`\${(progress.loaded / progress.total) * 100}% لود شد\`);
  },
  (error) => console.error(error)
);`,
            },
          },
        ],
      },
      {
        id: "l2",
        title: "DRACO و LoadingManager",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "DRACO یک فشرده‌ساز هندسه از گوگل است که حجم مدل‌ها را تا ۹۰٪ کم می‌کند: به‌جای ذخیره vertex ها به‌صورت خام، با الگوریتم‌های هوشمند کدگذاری می‌کند. DRACOLoader نیاز دارد فایل‌های decoder را از مسیر مشخصی سرو کنی (معمولاً از CDN یا node_modules کپی‌شده).",
              "LoadingManager یک هماهنگ‌کننده برای همه لودرهاست: سه رویداد onLoad، onProgress و onError می‌دهد و برای ساخت صفحه‌های loading حرفه‌ای استفاده می‌شود. هر لودر می‌تواند با پارامتر دوم به manager متصل شود.",
            ],
            code: {
              title: "مدل فشرده + پیشرفت کلی",
              code: `import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");

      const loadingManager = new THREE.LoadingManager(
      () => console.log("همه asset ها لود شدند"),
      (url, loaded, total) => {
      const pct = Math.round((loaded / total) * 100);
      document.querySelector("#progress").textContent = pct + "%";
      }
      );

      const gltfLoader = new GLTFLoader(loadingManager);
      gltfLoader.setDRACOLoader(dracoLoader);
      gltfLoader.load("/models/compressed.glb", (gltf) => scene.add(gltf.scene));`,
            },
            tip: "برای تبدیل مدل‌ها به glTF/DRACO از افزونه gltf-pipeline یا خود Blender استفاده کن؛ هر دو رایگان‌اند.",
          },
        ],
      },
    ],
  },
  {
    id: "10-animation",
    title: "حلقه انیمیشن و کنترل دوربین",
    description: "requestAnimationFrame، Clock، delta time، damping و OrbitControls.",
    icon: "🎞️",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "انیمیشن مستقل از فریم‌ریت",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "بزرگ‌ترین اشتباه مبتدی‌ها: cube.rotation.y += 0.01 در حلقه انیمیشن. روی مانیتور ۱۴۴ هرتز شیء ۲.۴ برابر سریع‌تر از ۶۰ هرتز می‌چرخد! راه‌حل: مقدار حرکت را در فاصله زمانی (delta) ضرب کن که با THREE.Clock به‌دست می‌آید.",
              "الگوی حرفه‌ای: در هر فریم ابتدا delta = clock.getDelta() بگیر (فاصله زمانی از فریم قبل)، بعد همه حرکت‌ها را با delta مقیاس کن. اگر به‌جای افزایش تدریجی از یک موقعیت هدف استفاده می‌کنی، از lerp یا damp استفاده کن تا حرکت نرم شود.",
            ],
            code: {
              title: "الگوی صحیح حلقه انیمیشن",
              code: `const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta(); // ثانیه از فریم قبل

  // چرخش ثابت — مستقل از فریم‌ریت
  cube.rotation.y += delta * Math.PI; // یک دور در ثانیه

  // حرکت نرم به سمت هدف — فرمول damping
  mesh.position.x = THREE.MathUtils.damp(
    mesh.position.x, targetX, 3, delta
  );

  if (mixer) mixer.update(delta); // انیمیشن GLTF
  renderer.render(scene, camera);
}
animate();`,
            },
            tip: "getDelta یک‌بار در هر فریم صدا بزن و در متغیر ذخیره کن؛ صدا زدن چندباره مقادیر مختلف می‌دهد.",
          },
        ],
      },
      {
        id: "l2",
        title: "OrbitControls — چرخش استاندارد دوربین",
        minutes: 10,
        sections: [
          {
            paragraphs: [
              "OrbitControls (داخل پکیج three در مسیر addons) دوربین را حول یک نقطه هدف می‌چرخاند: درگ ماوس = چرخش، اسکرول = زوم. برای فعال‌سازی damping نرم، controls.update() را در حلقه انیمیشن صدا بزن و enableDamping=true بگذار.",
            ],
            code: {
              title: "controls",
              code: `import { OrbitControls } from "three/addons/controls/OrbitControls.js";

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;  // حرکت با ماندگاری نرم
      controls.dampingFactor = 0.05;
      controls.maxDistance = 20;      // زوم محدود
      controls.minDistance = 2;
      controls.autoRotate = true;     // چرخش خودکار نمایشی
      controls.autoRotateSpeed = 0.5;
      controls.target.set(0, 1, 0);   // حول این نقطه بچرخد

      function animate() {
      requestAnimationFrame(animate);
      controls.update(); // بدون این، damping کار نمی‌کند
      renderer.render(scene, camera);
      }`,
            },
          },
        ],
      },
    ],
  },
  {
    id: "11-raycasting",
    title: "تعامل با Raycasting",
    description: "کلیک و هاور روی اشیاء سه‌بعدی؛ پل بین ماوس دوبعدی و دنیای سه‌بعدی.",
    icon: "🖱️",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "پرتاب پرتو از ماوس",
        minutes: 13,
        sections: [
          {
            paragraphs: [
              "ماوس روی صفحه دوبعدی است؛ صحنه سه‌بعدی است. Raycaster این فاصله را می‌پر: یک پرتو از دوربین به سمت نقطه ماوس شلیک می‌کند و لیستی از اشیائی که در مسیرش بودند با فاصله‌شان برمی‌گرداند.",
              "دو قدم تکرارشونده در همه پروژه‌ها: (۱) تبدیل مختصات ماوس به فضای نرمال NDC با فرمول ((x / width) * 2 - 1)؛ (۲) raycaster.setFromCamera و سپس intersectObjects. نتیجه آرایه‌ای مرتب بر اساس نزدیکی است؛ عضو اول یعنی نزدیک‌ترین.",
            ],
            code: {
              title: "کلیک روی شیء",
              code: `const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

window.addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

function checkHover() {
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(scene.children, true);
  if (hits.length > 0) {
    const first = hits[0];
    // اول.object = شیء برخورد کرده، اول.distance = فاصله
    first.object.material.color.set(0x22c55e);
  }
}

// در حلقه انیمیشن هر فریم یا در رویداد pointermove صدا بزن`,
            },
            warn: "پارامتر دوم intersectObjects (recursive=true) را فراموش نکن، وگرنه فقط مستقیم‌ترین فرزندها چک می‌شوند و مدل‌های گروه‌بندی‌شده پیدا نمی‌شوند.",
            tip: "برای رد کردن اشیاء بی‌اهمیت (مثل زمین)، لیست را محدود کن: raycaster.intersectObjects(clickableMeshes) — پرفورمنس چشمگیر بهتر می‌شود.",
          },
        ],
      },
    ],
  },
  {
    id: "12-environments",
    title: "محیط و HDRI",
    description: "نور محیطی واقعی با EnvironmentMap؛ راز بازتاب‌های زیبای PBR.",
    icon: "🌍",
    level: "متوسط",
    lessons: [
      {
        id: "l1",
        title: "Environment Map — نور از تصویر",
        minutes: 12,
        sections: [
          {
            paragraphs: [
              "متریال‌های فلزی و براق PBR بدون بازتاب محیط، خاکستری و مرده به نظر می‌رسند. راه‌حل: یک تصویر پانورامای ۳۶۰ درجه (HDRI) به‌عنوان نور محیط صحنه ست کن؛ Three.js از همان تصویر، نور واقع‌گرایانه می‌سازد و بازتاب‌هایش را روی سطوح براق می‌اندازد.",
              "ساده‌ترین راه بدون دانلود HDRI: RoomEnvironment که یک اتاق استودیویی مصنوعی می‌سازد. راه حرفه‌ای: RGBELoader با فایل‌های hdr از منابعی مثل Poly Haven.",
            ],
            code: {
              title: "دو راه ست کردن environment",
              code: `// راه ۱: بدون هیچ فایل — اتاق استودیو داخلی
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(
  new RoomEnvironment()
).texture;

// راه ۲: HDRI واقعی
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";

new RGBELoader().load("/envs/urban_alley_01_1k.hdr", (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture;      // فقط نور محیط
  scene.background = texture;       // اختیاری: پس‌زمینه هم شود
});`,
            },
            tip: "scene.backgroundIntensity و scene.environmentIntensity را جدا تنظیم کن تا پس‌زمینه روشن ولی بازتاب‌ها ملایم بماند.",
          },
        ],
      },
    ],
  },
  {
    id: "13-particles",
    title: "سیستم ذرات",
    description: "هزاران نقطه با Points و BufferGeometry؛ پایه کهکشان‌ساز و افکت‌های ویژه.",
    icon: "✨",
    level: "پیشرفته",
    lessons: [
      {
        id: "l1",
        title: "Points — رندر میلیون‌ها نقطه",
        minutes: 15,
        sections: [
          {
            paragraphs: [
              "Points یک Object3D است که هر vertex هندسه‌اش را به‌صورت یک مربع کوچک می‌کشد — ارزان‌ترین شکل ممکن روی GPU. با یک BufferGeometry که position های دست‌ساز دارد و PointsMaterial، می‌توانی هزاران ذره با یک draw call بکشی.",
              "هر ذره می‌تواند رنگ و اندازه متفاوت داشته باشد: attribute های color و size به هندسه اضافه کن و در PointsMaterial به ترتیب vertexColors=true و sizeAttenuation=true بگذار.",
            ],
            code: {
              title: "۱۰۰۰ ذره پخش‌شده",
              code: `const count = 1000;
const positions = new Float32Array(count * 3); // هر ذره: x, y, z
const colors = new Float32Array(count * 3);

for (let i = 0; i < count; i++) {
  // موقعیت تصادفی داخل مکعبی ۱۰×۱۰×۱۰
  positions[i * 3]     = (Math.random() - 0.5) * 10;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

  colors[i * 3]     = Math.random();
  colors[i * 3 + 1] = Math.random();
  colors[i * 3 + 2] = Math.random();
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
  size: 0.05,
  vertexColors: true,
  sizeAttenuation: true, // دورترها کوچک‌تر
});

const points = new THREE.Points(geometry, material);
scene.add(points);

// در حلقه انیمیشن: چرخش کل ابر ذره‌ها
// points.rotation.y += delta * 0.1;`,
            },
            warn: "PointsMaterial فقط مربع ساده می‌کشد؛ برای ذرات دایره‌ای یا بافت‌دار باید alphaMap بدهی یا سراغ ShaderMaterial بروی.",
          },
        ],
      },
    ],
  },
];
