import { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale } from '@/content/LocaleContext';

export interface ViewerItem {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxViewerProps {
  items: ViewerItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  // "sketch" renders "Sketch 4 of 8"; "angle" renders the localized angle label.
  counterKind: 'sketch' | 'angle';
}

export function LightboxViewer({ items, index, onClose, onNavigate, counterKind }: LightboxViewerProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [fading, setFading] = useState(false);
  const pendingRef = useRef<number | null>(null);

  const item = items[index];

  const navigate = useCallback(
    (next: number) => {
      if (next === index) return;
      pendingRef.current = next;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onNavigate(next);
        pendingRef.current = null;
        setFading(false);
        return;
      }
      setFading(true);
    },
    [index, onNavigate]
  );

  // After the fade-out completes, swap the image and fade back in.
  useEffect(() => {
    if (!fading) return;
    const id = window.setTimeout(() => {
      const next = pendingRef.current;
      if (next !== null) onNavigate(next);
      pendingRef.current = null;
      setFading(false);
    }, 180);
    return () => window.clearTimeout(id);
  }, [fading, onNavigate]);

  useEffect(() => {
    // Capture the opener on mount only — after that, document.activeElement
    // follows the Prev/Next buttons and would steal Escape's return target.
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {

    const prev = () => navigate(index === 0 ? items.length - 1 : index - 1);
    const next = () => navigate(index === items.length - 1 ? 0 : index + 1);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>('button, [href]');
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, navigate, onClose]);

  if (!item) return null;

  let touchStartX = 0;
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
      if (dx > 0) navigate(index === 0 ? items.length - 1 : index - 1);
      else navigate(index === items.length - 1 ? 0 : index + 1);
    }
  };

  const counter =
    counterKind === 'sketch'
      ? t.sketches.counterOf(index + 1, items.length)
      : t.gallery.angleOf(index + 1, items.length);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/95 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
      ref={dialogRef}
    >
      <div
        className="viewer-pop relative flex max-h-full w-full max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label={t.gallery.close}
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-paper-100 text-ink-900 transition-transform hover:scale-105"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <img
          src={item.src}
          alt={item.alt}
          className={`crossfade-layer max-h-[75vh] w-auto max-w-full rounded-lg object-contain transition-opacity duration-200 ${
            fading ? 'opacity-0' : 'opacity-100'
          }`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        />

        <p className="mt-4 text-sm font-medium text-paper-200">{item.caption}</p>

        {items.length > 1 && (
          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={() => navigate(index === 0 ? items.length - 1 : index - 1)}
              aria-label={t.gallery.prev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-paper-100 text-ink-900 transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="min-w-20 text-center text-xs text-paper-400">{counter}</span>
            <button
              onClick={() => navigate(index === items.length - 1 ? 0 : index + 1)}
              aria-label={t.gallery.next}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-paper-100 text-ink-900 transition-transform hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
