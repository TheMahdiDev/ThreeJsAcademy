import type { Project } from "./projects";

export const projectMorph: Project =   {
    slug: "particle-morph",
    title: "مورف ذرات بین دو شکل",
    emoji: "🔮",
    level: "پیشرفته",
    hours: "۵ ساعت",
    summary:
      "۱۰ هزار ذره که بین کره، کپی و مکعب جادویی مورف می‌شوند؛ کامل با شیدر، easing و تعامل ماوس. تمرین نهایی فصل شیدرها.",
    inspiration: {
      name: "AxiomeCG/awesome-threejs",
      url: "https://github.com/AxiomeCG/awesome-threejs",
      stars: "۱k+ ⭐",
      note: "افکت‌های particle morph از پرستاره‌ترین دموهای X/Twitter و لیست awesome؛ این آموزش پایه آن‌ها را از صفر می‌سازد.",
    },
    skills: ["GLSL", "BufferAttribute", "Morphing", "Mouse uniform"],
    steps: [
      {
        title: "گام ۱ — تولید موقعیت‌های دو شکل",
        body: "برای هر ذره دو موقعیت داریم: positionA (شکل فعلی) و positionB (شکل هدف). هر دو به‌صورت attribute به هندسه می‌روند.",
        code: `const COUNT = 10000;
const posA = new Float32Array(COUNT * 3); // کره
const posB = new Float32Array(COUNT * 3); // مکعب

for (let i = 0; i < COUNT; i++) {
  const i3 = i * 3;

  // شکل A: کره — توزیع یکنواخت روی سطح
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  posA[i3]     = Math.sin(phi) * Math.cos(theta) * 2;
  posA[i3 + 1] = Math.cos(phi) * 2;
  posA[i3 + 2] = Math.sin(phi) * Math.sin(theta) * 2;

  // شکل B: مکعب — توزیع روی وجه‌ها
  posB[i3]     = (Math.random() - 0.5) * 3;
  posB[i3 + 1] = (Math.random() - 0.5) * 3;
  posB[i3 + 2] = (Math.random() - 0.5) * 3;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(posA, 3));
geometry.setAttribute("aTarget", new THREE.BufferAttribute(posB, 3));`,
      },
      {
        title: "گام ۲ — شیدر مورف",
        body: "vertex shader با uniform به نام uProgress بین دو attribute ترکیب می‌کند. برای حرکت زیبا از تابع easing داخل GLSL استفاده کن.",
        code: `const vertexShader = \`
  uniform float uProgress;
  uniform float uTime;
  attribute vec3 aTarget;
  varying float vMix;

  // easing cubic
  float ease(float x) {
    return 1.0 - pow(1.0 - x, 3.0);
  }

  void main() {
    float t = ease(clamp(uProgress, 0.0, 1.0));
    vec3 pos = mix(position, aTarget, t);

    // نفس کشیدن زنده
    pos += normalize(position) * sin(uTime + position.y * 2.0) * 0.03;

    vMix = t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
\`;

const fragmentShader = \`
  varying float vMix;
  void main() {
    vec3 colorA = vec3(0.545, 0.361, 0.965); // بنفش
    vec3 colorB = vec3(0.133, 0.772, 0.372); // سبز
    gl_FragColor = vec4(mix(colorA, colorB, vMix), 1.0);
  }
\`;`,
      },
      {
        title: "گام ۳ — متریال و Points",
        body: "ShaderMaterial روی Points. اندازه ذره را هم در شیدر کنترل کن تا در مورف بزرگ/کوچک شود.",
        code: `const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms: { uProgress: { value: 0 }, uTime: { value: 0 } },
});
const points = new THREE.Points(geometry, material);
scene.add(points);`,
      },
      {
        title: "گام ۴ — انیمیشن رفت و برگشت",
        body: "uProgress را با حلقه بین ۰ و ۱ حرکت بده؛ هر کلیک جهت را عوض می‌کند. برای قطار مورف‌ها، موقعیت‌های شکل سوم/چهارم را هم به‌صورت attribute اضافه کن و انتخاب‌گر با uniform ایندکس کن.",
        code: `let direction = 1; // یا -1
let progress = 0;

window.addEventListener("click", () => (direction *= -1));

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  progress = THREE.MathUtils.clamp(
    progress + direction * delta * 0.5, 0, 1
  );
  material.uniforms.uProgress.value = progress;
  material.uniforms.uTime.value = clock.getElapsedTime();
  renderer.render(scene, camera);
}
animate();`,
      },
      {
        title: "گام ۵ — تعامل ماوس در شیدر",
        body: "موقعیت ماوس را به‌صورت uniform بفرست و در شیدر، ذرات نزدیک ماوس را کنار بزن (دفع). همین جزئیات کوچک، افکت را از «دمو» به «اثر هنری» می‌برد.",
        code: `// JS: موقعیت ماوس را به world تبدیل کن
const raycaster = new THREE.Raycaster();
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const mouseWorld = new THREE.Vector3();
window.addEventListener("pointermove", (e) => {
  pointer.set(
    (e.clientX / innerWidth) * 2 - 1,
    -(e.clientY / innerHeight) * 2 + 1
  );
  raycaster.setFromCamera(pointer, camera);
  raycaster.ray.intersectPlane(plane, mouseWorld);
  material.uniforms.uMouse.value.copy(mouseWorld);
});

// GLSL در vertex:
// uniform vec3 uMouse;
// float dist = distance(pos.xy, uMouse.xy);
// pos += normalize(pos - uMouse) * smoothstep(1.2, 0.0, dist) * 0.6;`,
      },
    ],
};
