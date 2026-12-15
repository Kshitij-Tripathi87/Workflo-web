// Camera space in metres. Each chamfered frame has a front, a reveal and an inset light channel.
const rim = [
  [-1, -0.72],
  [-0.78, -1],
  [0.78, -1],
  [1, -0.72],
  [1, 0.72],
  [0.78, 1],
  [-0.78, 1],
  [-1, 0.72],
];
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
export function optics(el: HTMLCanvasElement) {
  const c = el.getContext("2d");
  if (!c) return () => {};
  const shell = new Image();
  shell.src = innerWidth < 990 ? "/media/hallway-800.webp" : "/media/hallway.webp";
  let x = 37;
  function random() {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  }
  const dust = Array.from({ length: 175 }, () => [random(), random(), random(), random()]);
  let prior = -100;
  return (time: number, seconds: number, force = false) => {
    if (!force && seconds === 0 && time - prior < 1 / 30) return;
    prior = time;
    const width = el.clientWidth,
      height = el.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 2, 3840 / Math.max(width, height));
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    c.clearRect(0, 0, w, h);
    const unit = Math.max(w, h) / 1600;
    if (seconds < 1.6) {
      c.save();
      c.globalCompositeOperation = "lighter";
      const fade = 1 - ease((seconds - 0.5) / 1.1);
      for (const [a, b, d, f] of dust) {
        const wave = a * 6 + time * (0.16 + f * 0.05);
        c.globalAlpha = fade * (0.1 + 0.44 * f) * (0.5 + 0.5 * Math.sin(wave * 4));
        c.fillStyle = d > 0.72 ? "#ff9749" : "#9ca9b0";
        c.beginPath();
        c.arc(
          ((a + time * 0.006 * (1 + d)) % 1) * w,
          ((b - time * 0.009 * d + 100) % 1) * h,
          unit * (0.3 + 1.35 * d),
          0,
          Math.PI * 2,
        );
        c.fill();
      }
      // Register the practical light strips to the same object-fit frame as the exterior.
      const extent = Math.max(w, (h * 16) / 9),
        filmH = (extent * 9) / 16;
      const ox = (w - extent) * (width <= 990 ? 0.78 : 0.66),
        oy = (h - filmH) * 0.5;
      for (const [u, v, len, rotation] of [
        [0.851, 0.443, 0.063, 0.058],
        [0.678, 0.35, 0.017, -0.022],
        [0.422, 0.59, 0.006, 1.57],
        [0.703, 0.746, 0.016, -0.55],
      ]) {
        c.save();
        c.translate(ox + u * extent, oy + v * filmH);
        c.rotate(rotation);
        c.shadowColor = "#ff973c";
        c.shadowBlur = 18 * unit;
        c.fillStyle = "#ff9c52";
        for (let j = 1; j <= 5; j++) {
          c.globalAlpha = (fade * (0.08 + 0.06 * Math.sin(time * 1.257 + u * 6))) / j;
          c.fillRect(-len * extent * 0.5, -1.7 * j * unit, len * extent, 3.4 * j * unit);
        }
        c.restore();
      }
      c.restore();
    }
    if (seconds <= 0.86 || seconds >= 4.95) return;
    // Track forward along the centre axis. Near ribs leave the lens while far ribs converge.
    const p = ease((seconds - 0.86) / 4.09),
      eye = 10.8 * p;
    const focal = Math.max(h * 1.22, w * 0.76);
    const project = (i: number, z: number, r: number) => {
      const [a, b] = rim[i % 8],
        k = focal / Math.max(0.09, z - eye);
      return [w * 0.5 + a * 1.6 * r * k, h * 0.5 + (b * r + 0.095 * (1 - p)) * k];
    };
    function band(i: number, z: number, a: number, b: number, depth: number, paint: string) {
      const pts = [
        project(i, z, a),
        project(i + 1, z, a),
        project(i + 1, z + depth, b),
        project(i, z + depth, b),
      ];
      c!.beginPath();
      for (const [x, y] of pts) c!.lineTo(x, y);
      c!.closePath();
      c!.fillStyle = paint;
      c!.fill();
    }
    c.save();
    c.globalAlpha = ease((seconds - 0.86) / 0.7) * (1 - ease((seconds - 4.35) / 0.6));
    // The outer bay is visible only outside the furthest aperture.
    if (shell.naturalWidth) {
      c.save();
      c.beginPath();
      c.rect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        const [x, y] = project(i, 11.4, 1);
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
      c.clip("evenodd");
      c.drawImage(shell, 0, 0, w, h);
      c.restore();
    }
    for (let j = 5; j >= 0; j--) {
      const z = 2.3 + j * 1.82;
      if (z - eye < 0.32) continue;
      for (let i = 0; i < 8; i++) {
        const top = i === 1 || i === 5;
        band(i, z, 1, 1, 0.25, top ? "#42474a" : "#20272a");
        band(i, z, 1, 1.28, 0, "#0e1215");
        band(i, z, 1.009, 1.016, 0, "#757e84");
        band(i, z, 1.04, 1.18, 0, i % 2 ? "#22282b" : "#353b3d");
        band(i, z, 1.05, 1.06, 0, "#12171a");
        band(i, z, 1.2, 1.205, 0, "#4a4f53");
        if (i % 2 === 0) {
          band(i, z, 1.095, 1.133, 0, "#080b0d");
          band(i, z, 1.104, 1.117, 0, j % 2 ? "#ffaf64" : "#fff8ed");
        }
        if (j < 5) {
          band(i, z, 1.28, 1.28, 1.82, i === 5 ? "#26282860" : "#11161a44");
          const point = (t: number, z0: number) => {
            const a = project(i, z0, 1.28),
              b = project(i + 1, z0, 1.28);
            return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
          };
          for (const k of [0.07, 0.14, 0.5, 0.86, 0.93]) {
            const [x, y] = point(k, z),
              [x1, y1] = point(k, z + 1.82);
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x1, y1);
            c.strokeStyle = "#070a0d";
            c.lineWidth = unit * 5;
            c.stroke();
            c.strokeStyle = top && k === 0.5 ? "#ffcb8b" : "#86909582";
            c.lineWidth = unit * 1.5;
            c.stroke();
          }
        }
      }
    }
    c.restore();
  };
}
