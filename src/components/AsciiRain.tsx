import { useEffect, useRef } from 'react';

const glyphs = '#+/:;=*%@{}<>';

export function AsciiRain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current!;
    function scatter(drop: HTMLElement) {
      drop.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      drop.style.left = Math.random() * 98 + '%';
      drop.style.animationDuration = (4 + Math.random() * 5) + 's';
    }
    for (const drop of layer.children) {
      scatter(drop as HTMLElement);
      (drop as HTMLElement).style.animationDelay = -Math.random() * 7 + 's';
    }
    function repeat(event: AnimationEvent) {
      if (event.target instanceof HTMLElement) scatter(event.target);
    }
    const observer = new IntersectionObserver(([entry]) => {
      layer.dataset.active = String(entry.isIntersecting);
    });
    observer.observe(layer);
    layer.addEventListener('animationiteration', repeat);
    return () => {
      observer.disconnect();
      layer.removeEventListener('animationiteration', repeat);
    };
  }, []);
  return <div className="ascii-rain" ref={ref} aria-hidden="true">
    {Array.from({ length: 32 }, (_, i) => <i key={i} />)}
  </div>;
}
