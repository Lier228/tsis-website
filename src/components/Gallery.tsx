import { useEffect, useState } from 'react';
import { useLocale } from '@/content/LocaleContext';
import { galleryWorks, sketches } from '@/assets';
import { useReveal } from '@/hooks/useReveal';
import { AngleSheet } from './AngleSheet';
import { LightboxViewer, type ViewerItem } from './LightboxViewer';

export function Gallery() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  const [first, setFirst] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const count = galleryWorks.length;
  const [preview, setPreview] = useState({ id: '', index: 0 });
  const [sheet, setSheet] = useState<{ items: ViewerItem[]; title: string; opener: HTMLButtonElement } | null>(null);
  function shift(step: number) { setFirst(i => (i + step + count) % count); }
  const [viewer, setViewer] = useState<{
    items: ViewerItem[];
    index: number;
    kind: 'sketch' | 'angle';
  } | null>(null);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused || hover || focused || viewer || sheet || reduced) return;
    const timer = window.setInterval(() => {
      const rect = ref.current?.getBoundingClientRect();
      if (!document.hidden && rect && rect.top < innerHeight && rect.bottom > 0) setFirst(i => (i + 1) % count);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused, hover, focused, viewer, sheet, reduced, count, ref]);

  const openWork = (workId: (typeof galleryWorks)[number]['id'], opener: HTMLButtonElement) => {
    const work = galleryWorks.find((w) => w.id === workId)!;
    const items: ViewerItem[] = work.angles.map((a, i) => ({
      src: a,
      alt: t.gallery.works[workId].angles[i],
      caption: `${t.gallery.works[workId].title} — ${t.gallery.angleOf(i + 1, work.angles.length)}`,
    }));
    setSheet({items, title: t.gallery.works[workId].title, opener});
  };

  const openSketch = (i: number) => {
    const items: ViewerItem[] = sketches.map((s, idx) => ({
      src: s,
      alt: t.sketches.items[idx].alt,
      caption: t.sketches.items[idx].caption,
    }));
    setViewer({ items, index: i, kind: 'sketch' });
  };

  return (
    <section id="creative" className="border-t border-ink-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-lg text-ink-500">{t.gallery.subtitle}</p>
        </div>

        <h3 className="mt-12 text-xs font-semibold uppercase tracking-widest text-ink-400">
          Autodesk 3ds Max
        </h3>
        <div className="work-carousel" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
          onFocus={() => setFocused(true)} onBlur={e => setFocused(e.currentTarget.contains(e.relatedTarget))}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault();
              e.currentTarget.querySelector<HTMLButtonElement>(e.key === 'ArrowLeft' ? '.work-prev' : '.work-next')?.focus();
              shift(e.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
        <div className="work-controls">
          <button className="work-prev" aria-label={t.gallery.previousWork} onClick={() => shift(-1)}>←</button>
          <span>{first + 1} / {count}</span>
          <button className="work-next" aria-label={t.gallery.nextWork} onClick={() => shift(1)}>→</button>
          {!reduced && <button aria-label={paused ? t.gallery.resumeRotation : t.gallery.pauseRotation} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>}
        </div>
        <div className="work-slides">
          {[0, 1, 2].map(offset => galleryWorks[(first + offset) % count]).map((work) => (
            <button
              key={work.id}
              onClick={e => openWork(work.id, e.currentTarget)}
              onPointerMove={e => {
                if (e.pointerType === 'touch' || work.angles.length === 1) return;
                const r = e.currentTarget.getBoundingClientRect();
                const index = Math.max(0, Math.min(work.angles.length - 1, Math.floor((e.clientX - r.left) / r.width * work.angles.length)));
                if (preview.id !== work.id || preview.index !== index) setPreview({ id: work.id, index });
              }}
              onPointerLeave={() => setPreview({ id: '', index: 0 })}
              className="group relative overflow-hidden rounded-xl bg-ink-900 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              aria-label={`${t.gallery.works[work.id].title} — ${t.gallery.open}`}
            >
              <img
                src={work.angles[preview.id === work.id ? preview.index : 0]}
                alt={t.gallery.works[work.id].angles[preview.id === work.id ? preview.index : 0]}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 to-transparent p-4 pt-10">
                <h4 className="font-display text-lg font-semibold text-paper-50">
                  {t.gallery.works[work.id].title}
                </h4>
                <p className="mt-0.5 text-xs text-paper-400">
                  {work.angles.length > 1 && t.gallery.angleOf((preview.id === work.id ? preview.index : 0) + 1, work.angles.length) + ' · '}{t.gallery.open}
                </p>
              </div>
              {work.angles.length > 1 && <span className="angle-meter" aria-hidden="true">{work.angles.map((src, i) => <i key={src} data-current={i === (preview.id === work.id ? preview.index : 0)} />)}</span>}
            </button>
          ))}
        </div>
        </div>

        <h3 className="mt-16 text-xs font-semibold uppercase tracking-widest text-ink-400">
          {t.sketches.title}
        </h3>
        <p className="mt-2 text-sm text-ink-500">{t.sketches.subtitle}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {sketches.map((s, i) => (
            <button
              key={s}
              onClick={() => openSketch(i)}
              className="group text-left"
              aria-label={`${t.sketches.items[i].caption} — ${t.sketches.open}`}
            >
              <div className="overflow-hidden rounded-lg border border-ink-200 bg-paper-100 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                <img
                  src={s}
                  alt={t.sketches.items[i].alt}
                  className="aspect-[4/5] w-full object-contain transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <p className="mt-2 text-sm font-medium text-ink-600">{t.sketches.items[i].caption}</p>
            </button>
          ))}
        </div>
      </div>

      {sheet && <AngleSheet {...sheet} onClose={() => setSheet(null)} />}
      {viewer && (
        <LightboxViewer
          items={viewer.items}
          index={viewer.index}
          onClose={() => setViewer(null)}
          onNavigate={(i) => setViewer((v) => (v ? { ...v, index: i } : v))}
          counterKind={viewer.kind === 'sketch' ? 'sketch' : 'angle'}
        />
      )}
    </section>
  );
}
