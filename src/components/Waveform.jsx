import { useEffect, useRef } from "react";

const BAR = 3;
const BASE = [43, 59, 102]; // resting bars
const HOT = [244, 177, 62]; // bars near the pointer
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const easeOut = (x) => 1 - Math.pow(1 - x, 3);

// A decorative audio waveform. It rises on load, drifts while idle and
// swells around the pointer, a nod to the voice agents on the résumé.
const Waveform = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1e4, y: -1e4, power: 0 };
    let w = 0, h = 0, raf = 0, visible = true;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(performance.now() + 4000);
    };

    const draw = (now) => {
      const t = (now - start) / 1000;
      const gap = w < 560 ? 5 : 7;
      const step = BAR + gap;
      const n = Math.floor((w + gap) / step);
      const left = (w - (n * step - gap)) / 2;
      const rect = canvas.getBoundingClientRect();
      const px = pointer.x - rect.left;
      const dy = Math.abs(pointer.y - (rect.top + rect.height / 2));
      const target = clamp(1 - dy / 360, 0, 1);
      pointer.power += (target - pointer.power) * 0.08;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < n; i++) {
        const u = i / n;
        const x = left + i * step;
        const rise = reduce ? 1 : easeOut(clamp((t * 1000 - 250 - i * 9) / 800, 0, 1));
        const idle =
          (0.5 + 0.5 * Math.sin(u * 7 + t * 1.1)) *
          (0.5 + 0.5 * Math.sin(u * 19 - t * 1.7));
        const near = Math.exp(-Math.pow(x - px, 2) / (2 * 110 * 110)) * pointer.power;
        const amp = clamp(0.07 + 0.3 * idle + 0.62 * near, 0, 1) * rise;
        const bh = Math.max(BAR, amp * h);
        const [r, g, b] = mix(BASE, HOT, clamp(near * 1.4, 0, 1));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.roundRect(x, (h - bh) / 2, BAR, bh, BAR / 2);
        ctx.fill();
      }
    };

    const loop = (now) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };

    resize();
    window.addEventListener("resize", resize);
    let io;
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvas);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      io && io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="wave" aria-hidden="true" />;
};

export default Waveform;
