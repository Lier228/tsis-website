import { useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useLocale } from '@/content/LocaleContext';
import { useReveal } from '@/hooks/useReveal';

const repos = {
  lms: 'https://github.com/Lier228/lms-spring-backend',
  ranobe: 'https://github.com/Lier228/project-ranobereader',
  oop: 'https://github.com/Lier228/oop-project',
} as const;

export function Projects() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  const ledge = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ledge.current!;
    let frame = 0;
    function update() {
      frame = 0;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - el.getBoundingClientRect().top) / (window.innerHeight * 0.27)));
      el.style.setProperty('--cat-offset', (1 - progress) * 105 + '%');
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const items = [t.projects.items.lms, t.projects.items.ranobe, t.projects.items.oop];
  const keys = ['lms', 'ranobe', 'oop'] as const;

  return (
    <section id="projects" className="border-t border-ink-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="mt-3 text-lg text-ink-500">{t.projects.subtitle}</p>
        </div>

        <div className="project-branch mt-12 space-y-6">
          {items.map((p, i) => (
            <article
              key={keys[i]}
              className="group rounded-2xl border border-ink-200 bg-paper-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-400 hover:shadow-lg sm:p-8"
            >
              <span aria-hidden="true" className="commit-node" />
              <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {p.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink-900">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-600">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
                    {p.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-ink-300 bg-paper-50 px-3 py-1 text-xs font-medium text-ink-600"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={repos[keys[i]]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink-300 px-4 py-2 text-sm font-medium text-ink-700 transition-colors group-hover:border-ink-900 group-hover:bg-ink-900 group-hover:text-paper-50"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {t.projects.sourceCode}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div ref={ledge} className="cat-ledge" aria-hidden="true">
          <Github focusable="false" />
        </div>
      </div>
    </section>
  );
}
