import render0 from './assets/gallery/surge.webp';
import render1 from './assets/gallery/hornet.webp';
import hornetFirst from './assets/gallery/hornet-first.webp';
import hornetThird from './assets/gallery/hornet-third.webp';
import render2 from './assets/gallery/room-overhead.webp';
import render3 from './assets/gallery/room-flag.webp';
import render4 from './assets/gallery/room-speakers.webp';
import render5 from './assets/gallery/room-screen.webp';
import render6 from './assets/gallery/room-bed.webp';
import cabin0 from './assets/gallery/woodland-cabin-cover.webp';
import village0 from './assets/gallery/winter-village-cover.webp';
import village1 from './assets/gallery/winter-village-wide.webp';
import village2 from './assets/gallery/winter-village-street.webp';
import music0 from './assets/music-room-cover.jpg';
import sketch0 from './assets/sketches/01-blue-glasses.jpg';
import sketch1 from './assets/sketches/02-character-with-bowl.jpg';
import sketch2 from './assets/sketches/03-stylized-fox.jpg';
import sketch3 from './assets/sketches/04-expression-studies.jpg';
import sketch4 from './assets/sketches/05-cloaked-character.jpg';
import sketch5 from './assets/sketches/06-hand-gesture-studies.jpg';
import sketch6 from './assets/sketches/07-open-hand-study.jpg';
import sketch7 from './assets/sketches/08-rounded-cat.jpg';

export const galleryWorks = [
  { id: 'cabin', angles: [cabin0] },
  { id: 'village', angles: [village0, village1, village2] },
  { id: 'music', angles: [music0, render2, render3, render4, render5, render6] },
  { id: 'surge', angles: [render0] },
  { id: 'hornet', angles: [render1, hornetFirst, hornetThird] },
] as const;

export const sketches = [
  sketch0, sketch1, sketch2, sketch3, sketch4, sketch5, sketch6, sketch7,
];
export { default as portrait } from './assets/madiyar-portrait.webp';
