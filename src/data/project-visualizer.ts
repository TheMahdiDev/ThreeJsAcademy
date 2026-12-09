import type { Project } from "./projects";

export const projectVisualizer: Project =   {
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
};
