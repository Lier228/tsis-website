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

interface PlaybackUpdate {
  data: {
    isPaused: boolean;
    isBuffering: boolean;
    position: number;
    duration: number;
  };
}

export function VinylPlayer() {
  const { t } = useLocale();
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const embedHostRef = useRef<HTMLDivElement>(null);
  const createdRef = useRef(false);

  const loadPlayer = () => {
    if (loading) return;
    setLoading(true);

    const host = embedHostRef.current;
    if (!host) {
      setLoading(false);
      return;
    }

    const fail = () => {
      setPlaying(false);
      setLoaded(false);
      setLoading(false); // the Load button returns so the visitor can retry
      createdRef.current = false;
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
      api.createController(el, { uri: 'spotify:playlist:1DMis2bBTWTRnCyBdHa0nW' }, (controller) => {
        createdRef.current = true;
        setLoaded(true);
        setLoading(false);
        // Spin only during confirmed playback: not paused and not buffering.
        controller.addListener('playback_update', (payload) => {
          const update = (payload as { data?: PlaybackUpdate['data'] })?.data;
          if (!update) return;
          setPlaying(!update.isPaused && !update.isBuffering);
        });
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
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-40 w-40 shrink-0" aria-hidden="true">
          {/* styled sleeve — replace with approved cover artwork when supplied */}
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-ink-900 shadow-md">
            <div className="flex h-32 w-32 items-center justify-center rounded border border-paper-400/30 bg-paper-100">
              <span className="font-display text-4xl italic text-ink-800">MS</span>
            </div>
          </div>
          <div
            className={`vinyl-disc absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-900 shadow-lg ${
              playing ? 'is-spinning' : ''
            }`}
            style={{
              background:
                'repeating-radial-gradient(circle at center, #1d1d1d 0px, #1d1d1d 2px, #262626 3px, #1d1d1d 4px)',
            }}
          >
            <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent">
              <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper-50" />
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <h3 className="font-display text-lg font-semibold text-ink-900">{t.vinyl.title}</h3>
          <p className="mt-0.5 text-sm text-ink-500">{t.vinyl.subtitle}</p>

          <div className="mt-4" ref={embedHostRef}>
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
        </div>
      </div>
    </aside>
  );
}
