import { Mail, Github, ShieldCheck } from 'lucide-react';
import { useLocale } from '@/content/LocaleContext';
import { useReveal } from '@/hooks/useReveal';

const EMAIL = 'semeimadiar@gmail.com';
const GITHUB = 'https://github.com/Lier228';

export function Contact() {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="border-t border-ink-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl bg-ink-900 p-8 sm:p-12">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-paper-50 sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-lg text-paper-400">{t.contact.subtitle}</p>
              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 text-base text-paper-100 transition-colors hover:text-accent"
                >
                  <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  {EMAIL}
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-base text-paper-100 transition-colors hover:text-accent"
                >
                  <Github className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  github.com/Lier228
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-paper-400/20 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-paper-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {t.contact.privacyTitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-paper-300">
                {t.contact.privacyBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-ink-200 py-8">
      <p className="mx-auto max-w-6xl px-4 text-center text-sm text-ink-400 sm:px-6">
        {t.footer.rights}
      </p>
    </footer>
  );
}


