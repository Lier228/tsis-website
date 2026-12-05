import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import { useLocale } from '@/content/LocaleContext';
import { SpotifyPlayer } from './SpotifyPlayer';
import { PointerDots } from './PointerDots';
import room from '@/assets/music-room-cover.jpg';

export function Hero() {
  const { t } = useLocale();
  const [paused, setPaused] = useState(false);
  return (
    <section id="home" className="masthead" data-paused={paused}>
      <div className="orbit-field" aria-hidden="true">
        <PointerDots paused={paused} />
        <i className="orbit-plane"><b /></i>
        <i className="orbit-plane orbit-outer"><b /></i>
      </div>
      <div className="masthead-grid">
        <div className="masthead-copy">
          <p className="masthead-role">{t.hero.role}</p>
          <h1>{t.hero.name.split(' ').map(word => <span key={word}>{word} </span>)}</h1>
          <p className="masthead-intro">{t.hero.intro}</p>
          <div className="masthead-actions">
            <a href="#projects">{t.hero.viewProjects} <ArrowRight size={18} /></a>
            <a href="#contact">{t.hero.contact}</a>
          </div>
        </div>
        <a className="masthead-art" href="#creative">
          <img src={room} alt={t.gallery.works.music.angles[0]} />
          <div className="masthead-credit"><span>{t.gallery.works.music.title}</span><span>3ds Max <ArrowDownRight size={17} /></span></div>
        </a>
        <div className="masthead-player"><SpotifyPlayer /></div>
        <button type="button" className="orbit-control" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? t.hero.resumeMotion : t.hero.pauseMotion}
        </button>
      </div>
    </section>
  );
}
