import { useEffect, useState } from 'react';
import { ArrowRight, Mail, Target } from 'lucide-react';
import { useLocale } from '@/content/LocaleContext';
import { VinylPlayer } from './VinylPlayer';

export function Hero() {
  const { t } = useLocale();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className={reduced ? '' : 'animate-fade-up'}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-medium text-accent">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            {t.hero.goal}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-6xl">
            {t.hero.name}
          </h1>
          <p className="mt-3 font-display text-xl italic text-ink-500 sm:text-2xl">{t.hero.role}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
            {t.hero.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-paper-50 transition-colors hover:bg-ink-700"
            >
              {t.hero.viewProjects}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-900 hover:bg-paper-100"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t.hero.contact}
            </a>
          </div>
        </div>

        <div
          className={reduced ? 'lg:mt-12' : 'animate-fade-up lg:mt-12'}
          style={reduced ? undefined : { animationDelay: '150ms' }}
        >
          <VinylPlayer />
        </div>
      </div>
    </section>
  );
}
