import { useEffect, useRef } from 'react';

interface Dot {
  x: number;
  y: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  glow: number;
}

export function PointerDots({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const frozen = useRef(false);

  const resume = useRef<(() => void) | null>(null);
  useEffect(() => {
    frozen.current = paused;
    resume.current?.();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest('section');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !hero || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let dots: Dot[] = [];
    let width = 0, height = 0;
    let pointer: { x: number; y: number } | null = null;
    let visible = true, frame = 0, last = 0, phase = 0;

    function paint(animate: boolean, dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        let light = 0;
        if (animate) {
          let tx = 2.8 * Math.sin(phase + dot.y * .016);
          let ty = 2.4 * Math.cos(phase * .85 + dot.x * .011);
          if (pointer) {
            const rx = dot.x - pointer.x, ry = dot.y - pointer.y;
            const distance = Math.hypot(rx, ry);
            light = Math.max(0, 1 - distance / 170);
            const push = 49 * light * light / Math.max(distance, 1);
            tx += rx * push;
            ty += ry * push;
          }
          const drag = Math.pow(.76, dt);
          dot.vx = (dot.vx + (tx - dot.dx) * .115 * dt) * drag;
          dot.vy = (dot.vy + (ty - dot.dy) * .115 * dt) * drag;
          dot.dx += dot.vx * dt;
          dot.dy += dot.vy * dt;
          dot.glow += (light - dot.glow) * (1 - Math.pow(.84, dt));
        }
        ctx.fillStyle = 'rgba(145,230,207,' + (.27 + dot.glow * .65) + ')';
        ctx.beginPath();
        ctx.arc(dot.x + dot.dx, dot.y + dot.dy, 1.15 + dot.glow * 1.75, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden || motion.matches || frozen.current) { last = 0; return; }
      if (!last || now - last >= 27) {
        const dt = last ? Math.min((now - last) / 16.67, 2) : 1;
        last = now;
        phase += dt * .012;
        paint(true, dt);
      }
      frame = requestAnimationFrame(tick);
    }
    function wake() {
      if (!frame && visible && !document.hidden && !motion.matches && !frozen.current) {
        frame = requestAnimationFrame(tick);
      }
    }
    function resize() {
      if (!canvas || !ctx) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = [];
      for (let y = 13; y < height; y += 26) {
        for (let x = 13; x < width; x += 26) {
          dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0, glow: 0 });
        }
      }
      paint(false, 0);
      wake();
    }
    function move(event: PointerEvent) {
      if (motion.matches || frozen.current || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    function leave() { pointer = null; }
    function release(event: PointerEvent) { if (event.pointerType !== 'mouse') leave(); }
    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    resume.current = () => { leave(); wake(); };
    size.observe(canvas);
    visibility.observe(canvas);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerdown', move);
    hero.addEventListener('pointerup', release);
    hero.addEventListener('pointerleave', leave);
    hero.addEventListener('pointercancel', leave);
    motion.addEventListener('change', resize);
    document.addEventListener('visibilitychange', wake);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect(); visibility.disconnect();
      resume.current = null;
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerdown', move);
      hero.removeEventListener('pointerup', release);
      hero.removeEventListener('pointerleave', leave);
      hero.removeEventListener('pointercancel', leave);
      motion.removeEventListener('change', resize);
      document.removeEventListener('visibilitychange', wake);
    };
  }, []);
  return <canvas ref={ref} className="pointer-dots" aria-hidden="true" />;
}
