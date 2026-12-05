import { useLocale } from '@/content/LocaleContext';
import { useReveal } from '@/hooks/useReveal';

export function About() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="border-t border-ink-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {t.about.title}
            </h2>
            <div className="mt-4 h-1 w-16 bg-accent" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg leading-relaxed text-ink-600">{t.about.body}</p>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ink-400">
              {t.about.strengthsTitle}
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {t.about.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2 text-base text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
