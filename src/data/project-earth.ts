import type { Project } from "./projects";

export const projectEarth: Project =   {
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
};
