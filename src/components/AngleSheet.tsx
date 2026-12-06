import { useLayoutEffect, useRef, useState } from 'react';
import type { ViewerItem } from './LightboxViewer';
import { useLocale } from '@/content/LocaleContext';

export function AngleSheet({ items, title, opener, onClose }: {
  items: ViewerItem[]; title: string; opener: HTMLButtonElement; onClose: () => void;
}) {
  const { t } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  const [zoom, setZoom] = useState<number | null>(null);

  function fly(out: boolean) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
    const from = opener.getBoundingClientRect();
    const cards = Array.from(dialog.current!.querySelectorAll<HTMLButtonElement>('.angle-tile'));
    return Promise.all(cards.map((card, i) => {
      card.getAnimations().forEach(animation => animation.cancel());
      const rect = card.getBoundingClientRect();
      const dx = from.x + from.width / 2 - rect.x - rect.width / 2;
      const dy = from.y + from.height / 2 - rect.y - rect.height / 2;
      const small = { transform: `translate(${dx}px,${dy}px) scale(${from.width / rect.width},${from.height / rect.height}) rotate(${(i % 3 - 1) * 4}deg)`, opacity: .12 };
      const full = { transform: 'none', opacity: 1 };
      return card.animate(out ? [full, small] : [small, full], {
        duration: out ? 330 : 550, delay: (out ? cards.length - 1 - i : i) * 32,
        easing: out ? 'cubic-bezier(.55,.05,.85,.5)' : 'cubic-bezier(.16,1,.3,1)', fill: 'both',
      }).finished.catch(() => {});
    }));
  }

  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    void fly(false);
    return () => { el.close(); document.body.style.overflow = previous; opener.focus({preventScroll:true}); };
    // Opening geometry is measured once for this project.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opener]);

  async function dismiss() {
    if (closing.current) return;
    closing.current = true;
    if (zoom !== null) {
      setZoom(null);
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    }
    await fly(true);
    onClose();
  }

  return <dialog ref={dialog} className="angle-sheet" aria-label={title}
    onCancel={e => { e.preventDefault(); void dismiss(); }}>
    <header><h2>{title}</h2><button autoFocus aria-label={t.gallery.close} onClick={dismiss}>×</button></header>
    <div className="angle-grid" data-count={items.length} data-zoom={zoom !== null}>
      {items.map((item, i) => <button key={item.src} className="angle-tile"
        hidden={zoom !== null && i !== zoom} aria-pressed={zoom === i}
        onClick={() => { if (!closing.current) setZoom(zoom === i ? null : i); }}>
        <img src={item.src} alt={item.alt} /><span>{t.gallery.angleOf(i + 1, items.length)}</span>
      </button>)}
    </div>
  </dialog>;
}
