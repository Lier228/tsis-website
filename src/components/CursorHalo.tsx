import { useEffect, useRef } from 'react';

export function CursorHalo() {
  const ref = useRef<HTMLDivElement>(null);
  const ribbon = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const halo = ref.current!;
    const enabled = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    const segments = Array.from(ribbon.current!.querySelectorAll('path'));
    const points: { x: number; y: number; time: number }[] = [];
    const lifetime = 240;
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function hide() {
      halo.hidden = true;
      points.length = 0;
      for (const segment of segments) segment.removeAttribute('d');
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function paint() {
      const dx = targetX - x, dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      x += dx * 0.4;
      y += dy * 0.4;
      const stretch = 1 + Math.min(distance / 150, 0.65);
      const angle = Math.atan2(dy, dx);
      halo.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${angle}rad) scale(${stretch},${1/stretch})`;
      const now = performance.now();
      while (points.length && now - points[0].time >= lifetime) points.shift();
      if (distance > 1) {
        points.push({ x, y, time: now });
        if (points.length > segments.length + 1) points.shift();
      }
      // Shared cross-sections keep neighbouring slices joined around bends.
      const edges = points.map((point, i) => {
        const before = points[Math.max(0, i - 1)];
        const after = points[Math.min(points.length - 1, i + 1)];
        const vx = after.x - before.x, vy = after.y - before.y;
        const length = Math.hypot(vx, vy) || 1;
        const freshness = 1 - (now - point.time) / lifetime;
        const taper = i / Math.max(1, points.length - 1);
        const radius = 5 * taper * freshness;
        const nx = -vy / length * radius, ny = vx / length * radius;
        return { left: `${point.x + nx},${point.y + ny}`, right: `${point.x - nx},${point.y - ny}`, opacity: .52 * freshness * taper };
      });
      segments.forEach((segment, i) => {
        const a = edges[i], b = edges[i + 1];
        if (!b) { segment.removeAttribute('d'); return; }
        segment.setAttribute('d', `M${a.left} L${b.left} ${b.right} ${a.right} Z`);
        segment.style.opacity = String((a.opacity + b.opacity) / 2);
      });
      frame = distance > 0.25 || points.length ? requestAnimationFrame(paint) : 0;
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (!enabled.matches || event.pointerType !== 'mouse' || !(target instanceof Element) ||
          target.closest('iframe,input,textarea,[contenteditable=true],dialog,[role=dialog]')) {
        hide();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      if (halo.hidden) { x = targetX; y = targetY; }
      halo.hidden = false;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    document.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('keydown', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);
    return () => {
      hide();
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.removeEventListener('keydown', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
    };
  }, []);
  return <div aria-hidden="true">
    <div ref={ref} className="cursor-halo" hidden />
    <svg className="cursor-trail" ref={ribbon} focusable="false">
      {Array.from({ length: 32 }, (_, i) => <path key={i} />)}
    </svg>
  </div>;
}
