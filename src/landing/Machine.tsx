import { useEffect, useRef, type RefObject } from "react";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const keys = [
  [0, -0.78, 0.16, 0, 0.94],
  [1, -0.55, 0.2, 0, 1],
  [2, 0.38, 0.12, 0, 1],
  [3, -0.22, 0.42, -0.02, 1],
  [4.6, -1.05, 0.18, 0.2, 0.96],
];
const modes = [
  "Environment ready",
  "Policy loaded",
  "Execution active",
  "Evidence collection",
  "Verification",
  "Decision",
];
const signal = ["TASK", "POLICY", "RUN", "OBSERVE", "CHECK", "RECEIPT"];
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function mix(p: number, field: number) {
  const i = Math.max(
      1,
      keys.findIndex((k) => p <= k[0]),
    ),
    a = keys[i - 1],
    b = keys[i];
  const t = clamp((p - a[0]) / (b[0] - a[0]));
  return T.MathUtils.lerp(a[field], b[field], t * t * (3 - 2 * t));
}
function construct(scene: T.Scene, software: boolean) {
  const chassis = new T.Group(),
    body = new T.Group(),
    task = new T.Group(),
    evidence = new T.Group();
  scene.add(chassis);
  chassis.add(body, task, evidence);
  const steel = new T.MeshStandardMaterial({
    color: 0x57616a,
    metalness: software ? 0.34 : 0.84,
    roughness: 0.34,
  });
  const edge = new T.MeshStandardMaterial({
    color: 0xc9d1ce,
    metalness: software ? 0.4 : 0.86,
    roughness: 0.23,
  });
  const rubber = new T.MeshStandardMaterial({ color: 0x101518, roughness: 0.7 });
  const glass = new T.MeshPhysicalMaterial({
    color: 0x93b3bf,
    roughness: 0.1,
    opacity: 0.18,
    transparent: true,
    metalness: 0.37,
    clearcoat: 1,
    depthWrite: false,
  });
  const amber = new T.MeshBasicMaterial({ color: 0xff8335, toneMapped: false });
  const light = new T.MeshBasicMaterial({ color: 0xfff8dc });
  const parts = new Map<T.Material, T.BufferGeometry[]>();
  function rail(
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    parent = body,
  ) {
    const geo = new RoundedBoxGeometry(w, h, d, 1, Math.min(0.012, w / 4, h / 4, d / 4));
    if (parent === body) {
      if (!parts.has(mat)) parts.set(mat, []);
      parts.get(mat)!.push(geo.translate(x, y, z));
      return;
    }
    const m = new T.Mesh(geo, mat);
    parent.add(m);
    m.position.set(x, y, z);
  }
  for (const s of [-1, 1]) {
    rail(steel, 0, s * 0.32, 0, 0.99, 0.082, 0.71);
    rail(rubber, 0, s * 0.366, 0, 0.91, 0.018, 0.63);
    rail(edge, 0, s * 0.285, 0, 0.95, 0.009, 0.685);
    rail(glass, s * 0.45, 0, 0, 0.012, 0.56, 0.61);
    rail(glass, 0, 0, s * 0.316, 0.91, 0.56, 0.012);
    rail(light, 0, 0.265, s * 0.22, 0.72, 0.01, 0.013);
    rail(amber, s * 0.39, -0.255, 0, 0.012, 0.006, 0.53);
    for (const t of [-1, 1]) {
      rail(steel, t * 0.455, 0, s * 0.316, 0.066, 0.68, 0.068);
      rail(rubber, t * 0.457, 0, s * 0.35, 0.035, 0.49, 0.008);
      rail(edge, t * 0.455, 0, s * 0.357, 0.009, 0.42, 0.008);
      rail(amber, t * 0.472, 0.12, s * 0.358, 0.006, 0.19, 0.006);
      rail(steel, t * 0.316, 0, s * 0.14, 0.023, 0.56, 0.025);
      rail(edge, t * 0.33, 0, s * 0.14, 0.01, 0.56, 0.015);
      for (const u of [-1, 1]) {
        rail(steel, t * 0.454, u * 0.29, s * 0.312, 0.106, 0.142, 0.104);
        rail(rubber, t * 0.454, u * 0.3, s * 0.367, 0.069, 0.032, 0.006);
        for (const b of [-1, 1]) rail(edge, t * 0.454 + 0.021 * b, u * 0.3, s * 0.374, 0.012, 0.012, 0.012);
      }
    }
    for (let j = 0; j < 16; j++) rail(rubber, (j - 7.5) * 0.022, s * 0.323, 0.357, 0.012, 0.033, 0.005);
    rail(amber, s * 0.33, -0.32, 0.36, 0.074, 0.009, 0.006);
    rail(edge, s * 0.29, 0.383, 0, 0.08, 0.024, 0.6);
    rail(rubber, s * 0.29, 0.397, 0, 0.045, 0.009, 0.45);
  }
  rail(rubber, 0, 0.38, 0.04, 0.37, 0.025, 0.134);
  rail(amber, 0, 0.395, 0.04, 0.32, 0.005, 0.015);
  rail(steel, 0, -0.252, 0, 0.78, 0.05, 0.49);
  rail(rubber, 0, -0.22, 0, 0.58, 0.028, 0.4);
  rail(amber, 0, -0.23, 0.218, 0.45, 0.006, 0.014);
  rail(rubber, 0, -0.04, 0.125, 0.67, 0.438, 0.06);
  rail(edge, 0, -0.04, 0.157, 0.64, 0.413, 0.006);
  for (const item of [task, evidence]) {
    rail(steel, 0, 0, 0, 0.29, 0.06, 0.14, item);
    rail(rubber, 0, 0.034, 0, 0.25, 0.008, 0.09, item);
    for (let i = 0; i < 6; i++)
      rail(item === task ? light : amber, (i - 2.5) * 0.036, 0.04, 0, 0.018, 0.004, 0.067, item);
    rail(amber, 0, 0, 0.071, 0.21, 0.009, 0.005, item);
  }
  parts.forEach((batch, mat) => {
    body.add(new T.Mesh(mergeGeometries(batch), mat));
    batch.forEach((g) => g.dispose());
  });
  const screen = document.createElement("canvas");
  screen.width = 640;
  screen.height = 400;
  const c = screen.getContext("2d")!,
    map = new T.CanvasTexture(screen);
  map.colorSpace = T.SRGBColorSpace;
  const display = new T.Mesh(
    new T.PlaneGeometry(0.626, 0.394),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
  );
  display.position.set(0, -0.04, 0.163);
  body.add(display);
  const beacon = new T.PointLight(0xff7122, 0.45, 0.8);
  beacon.position.set(0.1, 0.09, 0.24);
  body.add(beacon);
  let previous = -1,
    noise = 0,
    last = -1,
    position = 0,
    payload = 0;
  return {
    map,
    update(p: number, dt: number, t: number) {
      const k = 1 - (1 - 0.085) ** (dt / 16.7);
      position += (p - position) * k;
      payload += (p - payload) * Math.min(1, 1.3 * k);
      chassis.rotation.set(mix(position, 2), mix(position, 1), 0.012 * Math.sin(0.9 * t));
      chassis.position.y = mix(position, 3) + 0.012 * Math.sin(1.4 * t);
      chassis.scale.setScalar(mix(position, 4));
      const q =
        payload <= 1 ? 0.5 * clamp((payload - 0.55) / 0.45) : 0.5 + 0.5 * clamp((payload - 1) / 0.6);
      task.position.set(0, 0.39 + (1 - q) * (0.24 + 0.012 * Math.sin(2 * t)), 0.04 + 0.3 * (1 - q));
      task.rotation.x = 0.2 * (1 - q);
      task.visible = q < 0.998;
      const e = clamp((payload - 2.35) / 0.65);
      evidence.visible = payload >= 1.95 && e < 0.999;
      evidence.position.set(0, 0.395 + 0.3 * (1 - e * e), 0.04);
      evidence.rotation.y = 6 * (1 - e);
      beacon.intensity = 0.45 + 0.1 * Math.sin(7 * t);
      if (t - last < 1 / 24) return;
      last = t;
      const mode = [0.55, 1.6, 2.25, 2.85, 3.65].filter((v) => position >= v).length;
      if (previous !== mode) {
        previous = mode;
        noise = 1;
      }
      c.fillStyle = "#10181c";
      c.fillRect(0, 0, 640, 400);
      c.fillStyle = "#c5d1cf";
      c.font = "30px monospace";
      c.fillText("WORKFLO    /    EXECUTION", 36, 62);
      c.fillStyle = "#ff9956";
      c.font = "bold 77px monospace";
      c.fillText(signal[mode], 36, 212);
      c.fillStyle = "#e9e6df";
      c.font = "36px monospace";
      c.fillText(modes[mode], 36, 305);
      for (let j = 0; j < 6; j++) {
        c.fillStyle = j <= mode ? "#ff9956" : "#455054";
        c.fillRect(36 + j * 96, 350, 83, 9);
      }
      c.fillStyle = "#12222844";
      for (let i = (t * 30) % 6; i < 400; i += 6) c.fillRect(0, i, 640, 2);
      if (noise > 0.02) {
        c.fillStyle = "rgba(255,169,91," + noise * 0.45 + ")";
        for (let i = 0; i < 10; i++) c.fillRect(Math.random() * 550, Math.random() * 400, 90, 3);
        noise *= 0.9;
      }
      map.needsUpdate = true;
    },
  };
}
export default function Machine({
  active,
  progress,
  compact,
}: {
  active: boolean;
  progress: RefObject<number>;
  compact: boolean;
}) {
  const mount = useRef<HTMLDivElement>(null),
    running = useRef<() => void>(() => {}),
    live = useRef(active);
  useEffect(() => {
    live.current = active;
    running.current();
  }, [active]);
  useEffect(() => {
    const host = mount.current!,
      canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: !compact });
    if (!context) return;
    const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    host.append(canvas);
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(26, 1, 0.05, 20);
    const info = context.getExtension("WEBGL_debug_renderer_info");
    const software =
      info && /SwiftShader|llvmpipe/i.test(context.getParameter(info.UNMASKED_RENDERER_WEBGL));
    let texture: T.WebGLRenderTarget | undefined;
    if (!software) {
      const env = new RoomEnvironment(),
        pmrem = new T.PMREMGenerator(renderer);
      texture = pmrem.fromScene(env, 0.04);
      scene.environmentIntensity = 0.58;
      scene.environment = texture.texture;
      env.dispose();
      pmrem.dispose();
    } else {
      scene.add(new T.HemisphereLight(0xd6edff, 0x98a9c5, 3.2));
      const key = new T.DirectionalLight(0xf1f6ff, 4.6);
      key.position.set(4, 2, -1);
      scene.add(key);
    }
    const sun = new T.DirectionalLight(0xffefd9, 2.4);
    sun.position.set(-2, 4, 3);
    scene.add(sun);
    const model = construct(scene, !!software);
    let frame = 0,
      time = 0,
      elapsed = 0,
      slow = 0,
      quality = software ? 0.7 : compact ? 1.25 : 2;
    function resize() {
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!h || !w) return;
      cam.aspect = w / h;
      const d = compact ? (innerWidth > innerHeight ? 2.75 : 3) : cam.aspect < 0.75 ? 3.45 : 3.05;
      cam.position.set(0, 0.34 * d, d);
      cam.lookAt(0, -0.03, 0);
      cam.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(devicePixelRatio, quality, (software ? 960 : 3840) / Math.max(w, h)));
      renderer.setSize(w, h);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    function render(now: number) {
      frame = 0;
      if (!live.current || document.hidden || context!.isContextLost()) return;
      if (software && now - time < 60) {
        frame = requestAnimationFrame(render);
        return;
      }
      const dt = Math.min(200, now - time);
      time = now;
      elapsed += dt;
      if (dt > 42 && quality > 0.75 && ++slow >= 12) {
        quality = Math.max(0.75, quality * 0.8);
        slow = 0;
        resize();
      }
      model.update(progress.current, dt, elapsed / 1000);
      renderer.render(scene, cam);
      frame = requestAnimationFrame(render);
    }
    function wake() {
      if (!frame && live.current) {
        time = performance.now();
        frame = requestAnimationFrame(render);
      }
    }
    running.current = wake;
    wake();
    document.addEventListener("visibilitychange", wake);
    canvas.addEventListener("webglcontextrestored", wake);
    return () => {
      running.current = () => {};
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextrestored", wake);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      model.map.dispose();
      texture?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [compact]);
  return <div className="machine" ref={mount} aria-hidden="true" />;
}
