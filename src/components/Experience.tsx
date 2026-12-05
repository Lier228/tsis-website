import { GraduationCap, BookOpen } from 'lucide-react';
import { useLocale } from '@/content/LocaleContext';
import { useReveal } from '@/hooks/useReveal';

interface Entry {
  title: string;
  detail: string;
}

function EntryList({ entries }: { entries: readonly Entry[] }) {
  return (
    <ol className="space-y-5">
      {entries.map((e) => (
        <li key={e.title} className="relative border-l-2 border-ink-200 pl-5">
          <span
            className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          <h4 className="font-semibold text-ink-900">{e.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-ink-500">{e.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className="border-t border-ink-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
          {t.experience.title}
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-400">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              {t.experience.educationTitle}
            </h3>
            <div className="mt-6">
              <EntryList entries={t.experience.education} />
            </div>
            <h3 className="mt-10 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-400">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              BITLAB
            </h3>
            <div className="mt-6">
              <EntryList entries={t.experience.courses} />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
              {t.experience.learningTitle}
            </h3>
            <p className="mt-2 text-xs italic text-ink-400">{t.experience.learningNote}</p>
            <div className="mt-6">
              <EntryList entries={t.experience.learning} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
