"use client";

import { useEffect, useRef } from "react";

// The curve and its tangent define the centre and tilt of each wire ring.
function sample(t: number) {
  const { sin, cos } = Math;
  return {
    x: sin(t) + 2 * sin(2 * t),
    y: cos(t) - 2 * cos(2 * t),
    z: -sin(3 * t),
    dx: cos(t) + 4 * cos(2 * t),
    dy: -sin(t) + 4 * sin(2 * t),
    dz: -3 * cos(3 * t),
    depth: 0,
  };
}

export function NeuralKnot() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let paper = getComputedStyle(document.body).backgroundColor;
    let ink = getComputedStyle(document.body).color;
    const { sin, cos, PI } = Math;
    const rings = Array.from({ length: 460 }, (_, i) =>
      sample((i * 2 * PI) / 460),
    );
    const dust = Array.from({ length: 1800 }, (_, i) => ({
      point: rings[i % rings.length],
      angle: Math.random() * 2 * PI,
      speed: Math.random(),
      offset: Math.random(),
    }));
    let frame = 0,
      visible = false,
      last = 0,
      time = 0;
    let tx = 0,
      ty = 0,
      yaw = 0,
      pitch = 0;

    function draw(now: number) {
      if (!reduce.matches && visible) frame = requestAnimationFrame(draw);
      if (last && now - last < 32 && !reduce.matches) return;
      if (!reduce.matches) time += Math.min(50, now - last) * 0.001;
      last = now;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const scroll = reduce.matches
        ? 0
        : Math.min(1, (window.scrollY / innerHeight) * 1.6);
      yaw += (tx - yaw) * 0.09;
      pitch += (ty - pitch) * 0.09;
      const a = reduce.matches ? 0 : 0.27 * sin(time * 0.43) + yaw;
      const b = reduce.matches ? 0 : 0.15 * sin(time * 0.55) + pitch;
      const ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b);
      const w = canvas.width,
        h = canvas.height,
        unit = w / 8.2;
      ctx.resetTransform();
      ctx.clearRect(0, 0, w, h);
      ctx.translate(w / 2, h * 0.52);
      ctx.scale(unit, unit);
      ctx.save();
      ctx.translate(0, 3.06);
      ctx.scale(2.75, 0.27);
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      shade.addColorStop(0, "rgba(30,25,12,.22)");
      shade.addColorStop(1, "transparent");
      ctx.fillStyle = shade;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
      ctx.rotate(reduce.matches ? 0 : 0.09 * sin(time * 0.36));
      for (const p of rings) p.depth = (p.z * ca - p.x * sa) * cb + p.y * sb;
      rings.sort((p, q) => p.depth - q.depth);
      ctx.fillStyle = paper;
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(0.011, (0.77 * rect.width) / w / unit);
      // Opaque discs hide the rear wires at each crossing.
      for (const p of rings) {
        const x = p.x * ca + p.z * sa,
          y = p.y * cb - (p.z * ca - p.x * sa) * sb;
        const dx = p.dx * ca + p.dz * sa,
          dy = p.dy * cb - (p.dz * ca - p.dx * sa) * sb;
        const dz = (p.dz * ca - p.dx * sa) * cb + p.dy * sb;
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          0.73,
          (0.73 * Math.abs(dz)) / Math.hypot(dx, dy, dz),
          Math.atan2(-dx, dy),
          0,
          2 * PI,
        );
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = ink;
      for (const { point: p, angle, speed, offset } of dust) {
        const x = p.x * ca + p.z * sa,
          y = p.y * cb - (p.z * ca - p.x * sa) * sb;
        if ((x < 1 || y > -0.4) && speed > scroll) continue;
        const distance = 0.72 + offset * (0.5 + scroll * 2.2);
        ctx.globalAlpha = (1 - offset) * 0.83;
        ctx.fillRect(
          x + cos(angle) * distance,
          y + sin(angle) * distance,
          0.016,
          0.016,
        );
      }
      ctx.globalAlpha = 1;
      canvas.style.opacity = String(1 - scroll * 0.75);
    }

    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) draw(performance.now());
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    function move(e: PointerEvent) {
      tx = (e.clientX / innerWidth - 0.5) * 0.65;
      ty = (e.clientY / innerHeight - 0.5) * 0.5;
    }
    function palette() {
      paper = getComputedStyle(document.body).backgroundColor;
      ink = getComputedStyle(document.body).color;
      restart();
    }
    window.addEventListener("palettechange", palette);
    resize.observe(canvas);
    observer.observe(canvas);
    window.addEventListener("pointermove", move);
    reduce.addEventListener("change", restart);
    return () => {
      observer.disconnect();
      window.removeEventListener("palettechange", palette);
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      reduce.removeEventListener("change", restart);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
