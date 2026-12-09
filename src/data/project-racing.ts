import type { Project } from "./projects";

export const projectRacing: Project =   {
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
};
