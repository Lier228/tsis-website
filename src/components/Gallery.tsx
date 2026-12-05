import { useState } from 'react';
import { useLocale } from '@/content/LocaleContext';
import { galleryWorks, sketches } from '@/assets';
import { useReveal } from '@/hooks/useReveal';
import { LightboxViewer, type ViewerItem } from './LightboxViewer';

export function Gallery() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  const [viewer, setViewer] = useState<{
    items: ViewerItem[];
    index: number;
    kind: 'sketch' | 'angle';
  } | null>(null);

  const openWork = (workId: (typeof galleryWorks)[number]['id'], angle: number) => {
    const work = galleryWorks.find((w) => w.id === workId)!;
    const items: ViewerItem[] = work.angles.map((a, i) => ({
      src: a.src,
      alt: t.gallery.works[workId].angles[i],
      caption: `${t.gallery.works[workId].title} — ${t.gallery.angleOf(i + 1, work.angles.length)}`,
    }));
    setViewer({ items, index: angle, kind: 'angle' });
  };

  const openSketch = (i: number) => {
    const items: ViewerItem[] = sketches.map((s, idx) => ({
      src: s.src,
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
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryWorks.map((work) => (
            <button
              key={work.id}
              onClick={() => openWork(work.id, 0)}
              className="group relative overflow-hidden rounded-xl bg-ink-900 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              aria-label={`${t.gallery.works[work.id].title} — ${t.gallery.open}`}
            >
              <img
                src={work.angles[0].src}
                alt={t.gallery.works[work.id].angles[0]}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 to-transparent p-4 pt-10">
                <h4 className="font-display text-lg font-semibold text-paper-50">
                  {t.gallery.works[work.id].title}
                </h4>
                <p className="mt-0.5 text-xs text-paper-400">
                  {t.gallery.angleOf(1, work.angles.length)} · {t.gallery.open}
                </p>
              </div>
            </button>
          ))}
        </div>

        <h3 className="mt-16 text-xs font-semibold uppercase tracking-widest text-ink-400">
          {t.sketches.title}
        </h3>
        <p className="mt-2 text-sm text-ink-500">{t.sketches.subtitle}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {sketches.map((s, i) => (
            <button
              key={s.captionKey}
              onClick={() => openSketch(i)}
              className="group text-left"
              aria-label={`${t.sketches.items[i].caption} — ${t.sketches.open}`}
            >
              <div className="overflow-hidden rounded-lg border border-ink-200 bg-paper-100 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                <img
                  src={s.src}
                  alt={t.sketches.items[i].alt}
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-2 text-sm font-medium text-ink-600">{t.sketches.items[i].caption}</p>
            </button>
          ))}
        </div>
      </div>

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
