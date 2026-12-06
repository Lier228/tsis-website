import { AsciiRain } from './AsciiRain';
import { useRef, type PointerEvent } from 'react';
import { useLocale } from '@/content/LocaleContext';
import { useReveal } from '@/hooks/useReveal';
import { portrait } from '@/assets';

export function About() {
  const { t, locale } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  const studio = useRef<HTMLIFrameElement>(null);

  function turnSculpture(event: PointerEvent<HTMLElement>) {
    const frame = studio.current;
    if (!frame || event.pointerType === 'touch') return;
    const bounds = frame.getBoundingClientRect();
    frame.contentWindow?.postMessage({
      type: 'about-pointer', x: event.clientX - bounds.left, y: event.clientY - bounds.top,
    }, window.location.origin);
  }

  return (
    <section id="about" onPointerMove={turnSculpture} className="relative isolate border-t border-ink-200 py-20 md:py-28">
      <AsciiRain />
      <div ref={ref} className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-x-12 md:grid-cols-[1fr_1.2fr] lg:grid-rows-[auto_1fr] md:gap-x-20">
          <div className="lg:contents">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {t.about.title}
            </h2>
            <iframe ref={studio} className="ascii-study lg:col-start-1 lg:row-start-2" src={`./ascii-studio.html?lang=${locale}`} loading="lazy" title={t.about.artTitle} />
          </div>
          <div className="mt-12 md:mt-0 lg:col-start-2 lg:row-start-2 lg:mt-5">
            <div className="about-profile">
              <div className="portrait-wrap" onPointerMove={event => {
                if (event.pointerType === 'touch') return;
                const box = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--tilt-y', ((event.clientX - box.left) / box.width * 32 - 16) + 'deg');
                event.currentTarget.style.setProperty('--tilt-x', (14 - (event.clientY - box.top) / box.height * 28) + 'deg');
              }} onPointerLeave={event => {
                event.currentTarget.style.removeProperty('--tilt-y');
                event.currentTarget.style.removeProperty('--tilt-x');
              }}>
              <div className="portrait-layer">
                <img src={portrait} alt={t.hero.name} loading="lazy" width="600" height="685" />
                <svg className="portrait-contour" viewBox="0 0 600 685" aria-hidden="true" focusable="false">
                  <defs>
                    <path id="portrait-edge" d="M0 639 Q18 640 40 622 L98 604 Q125 561 170 551 L203 539 Q216 521 202 472 L190 416 Q161 423 158 380 L151 323 L112 322 Q142 292 148 255 L157 208 L151 197 L191 169 L150 164 Q184 147 214 135 Q277 111 324 118 L347 105 L366 124 L404 159 L450 74 L425 164 Q452 175 443 220 Q462 261 461 310 L433 347 Q436 412 410 464 Q396 512 370 540 L371 551 Q441 566 494 591 Q543 619 578 682" />
                  </defs>
                  <text><textPath href="#portrait-edge" textLength="100%" lengthAdjust="spacing">{'·:+/'.repeat(22)}</textPath></text>
                  <g className="portrait-frame">
                    {[30, 679].map(y => <text key={y} x="4" y={y} textLength="592" lengthAdjust="spacingAndGlyphs">+-------------------------+</text>)}
                    {[15, 585].map(x => <text key={x} x={x} textAnchor="middle">
                      {Array.from({ length: 20 }, (_, i) => <tspan key={i} x={x} y={58 + i * 31}>|</tspan>)}
                    </text>)}
                  </g>
                </svg>
              </div>
              </div>
              <p className="text-lg leading-relaxed text-ink-600">{t.about.body}</p>
            </div>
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
