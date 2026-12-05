import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/content/LocaleContext';
import { locales } from '@/content/LocaleContext';

const sectionIds = ['home', 'about', 'projects', 'experience', 'creative', 'contact'] as const;

function LangSelector() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-ink-700 bg-paper-100 p-0.5"
    >
      {locales.map((code) => (
        <button
          key={code}
          onClick={() => setLocale(code)}
          lang={code}
          aria-label={{ kk: 'Қазақша', ru: 'Русский', en: 'English' }[code]}
          aria-pressed={locale === code}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
            locale === code
              ? 'bg-ink-900 text-paper-50'
              : 'text-ink-600 hover:text-ink-800'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [menuOpen]);

  const links = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'creative', label: t.nav.creative },
    { id: 'contact', label: t.nav.contact },
  ];

  // Scroll first, then update the hash without jumping, then close the menu вЂ”
  // closing before the scroll starts would cancel smooth scrolling.
  const handleMobileNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
    window.history.replaceState(null, '', `#${id}`);
    setMenuOpen(false);
  };

  return (
    <header ref={menuRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-paper-50/95 shadow-sm backdrop-blur' : 'bg-paper-50'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#home" className="font-display text-lg font-semibold tracking-tight">
          {t.hero.name}
        </a>

        <nav aria-label={t.nav.home} className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
            >
              {l.label}
            </a>
          ))}
          <LangSelector />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LangSelector />
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-300 text-ink-700"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {menuOpen ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={t.nav.home}
          className="border-t border-ink-200 bg-paper-50 px-4 pb-4 pt-2 md:hidden"
        >
          {sectionIds.map((id) => {
            const link = id === 'home' ? null : links.find((l) => l.id === id);
            const label = id === 'home' ? t.nav.home : link?.label;
            if (!label) return null;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleMobileNav(e, id)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink-700 hover:bg-paper-100"
              >
                {label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
