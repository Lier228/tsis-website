import { useRef, useState } from 'react';
import { useLocale } from '@/content/LocaleContext';

const PLAYLIST_URL = 'https://open.spotify.com/playlist/1DMis2bBTWTRnCyBdHa0nW';

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: {
      createController: (
        el: HTMLElement,
        opts: Record<string, unknown>,
        cb: (c: SpotifyIframeController) => void
      ) => void;
    }) => void;
  }
}

interface SpotifyIframeController {
  addListener(event: string, cb: (payload?: unknown) => void): void;
}

export function SpotifyPlayer() {
  const { t } = useLocale();
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const embedHostRef = useRef<HTMLDivElement>(null);

  const loadPlayer = () => {
    if (loading || loaded) return;
    setLoading(true);

    const host = embedHostRef.current;
    if (!host) {
      setLoading(false);
      return;
    }

    const fail = () => {
      host.replaceChildren();
      script.remove();
      setLoaded(false);
      setLoading(false); // the Load button returns so the visitor can retry
    };

    const el = document.createElement('div');
    el.style.width = '100%';
    el.style.height = '152px';
    host.appendChild(el);

    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    script.onerror = fail;
    window.onSpotifyIframeApiReady = (api) => {
      api.createController(el, { uri: 'spotify:playlist:1DMis2bBTWTRnCyBdHa0nW', width: '100%', height: 152 }, (controller) => {
        setLoaded(true);
        setLoading(false);
        controller.addListener('error', fail);
      });
    };
    document.body.appendChild(script);
  };

  return (
    <aside
      aria-label={t.vinyl.title}
      className="rounded-2xl border border-ink-200 bg-paper-100 p-6 shadow-sm"
    >
      <h3 className="font-display text-lg font-semibold text-ink-900">{t.vinyl.title}</h3>
      <p className="mt-0.5 text-sm text-ink-500">{t.vinyl.subtitle}</p>

      <div className="mt-4">
        <div ref={embedHostRef} />
        {!loaded && (
          <button
            onClick={loadPlayer}
            disabled={loading}
            className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-paper-50 transition-colors hover:bg-ink-700 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? t.vinyl.loading : t.vinyl.load}
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
        <a
          href={PLAYLIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-ink-500 underline underline-offset-4 hover:text-ink-900"
        >
          {t.vinyl.openSpotify}
        </a>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink-400">{t.vinyl.note}</p>
    </aside>
  );
}
