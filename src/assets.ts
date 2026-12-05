// Single source of truth for every gallery image path.
// Replace the files below with real artwork (same filename, any raster format)
// and update the import paths here — nothing else in the app needs to change.
//
// STATUS: PLACEHOLDERS. The supplied renders and sketch scans have not been
// uploaded yet; these SVGs stand in until they arrive.
// RIGHTS: sources and publication rights for reused 3ds Max models, textures,
// posters, and screen artwork still need checking before publication.

import cabin1 from './assets/gallery/cabin-1.svg';
import cabin2 from './assets/gallery/cabin-2.svg';
import cabin3 from './assets/gallery/cabin-3.svg';
import cabin4 from './assets/gallery/cabin-4.svg';
import village1 from './assets/gallery/village-1.svg';
import village2 from './assets/gallery/village-2.svg';
import village3 from './assets/gallery/village-3.svg';
import village4 from './assets/gallery/village-4.svg';
import music1 from './assets/gallery/music-room-1.svg';
import music2 from './assets/gallery/music-room-2.svg';
import music3 from './assets/gallery/music-room-3.svg';
import music4 from './assets/gallery/music-room-4.svg';
import sketch1 from './assets/sketches/sketch-1.svg';
import sketch2 from './assets/sketches/sketch-2.svg';
import sketch3 from './assets/sketches/sketch-3.svg';
import sketch4 from './assets/sketches/sketch-4.svg';
import sketch5 from './assets/sketches/sketch-5.svg';
import sketch6 from './assets/sketches/sketch-6.svg';
import sketch7 from './assets/sketches/sketch-7.svg';
import sketch8 from './assets/sketches/sketch-8.svg';

import type { GalleryWork, SketchItem } from './content/types';

export const galleryWorks: GalleryWork[] = [
  {
    id: 'cabin',
    titleKey: 'gallery.cabin.title',
    angles: [
      { src: cabin1, altKey: 'gallery.cabin.angles.0' },
      { src: cabin2, altKey: 'gallery.cabin.angles.1' },
      { src: cabin3, altKey: 'gallery.cabin.angles.2' },
      { src: cabin4, altKey: 'gallery.cabin.angles.3' },
    ],
  },
  {
    id: 'village',
    titleKey: 'gallery.village.title',
    angles: [
      { src: village1, altKey: 'gallery.village.angles.0' },
      { src: village2, altKey: 'gallery.village.angles.1' },
      { src: village3, altKey: 'gallery.village.angles.2' },
      { src: village4, altKey: 'gallery.village.angles.3' },
    ],
  },
  {
    id: 'music',
    titleKey: 'gallery.music.title',
    angles: [
      { src: music1, altKey: 'gallery.music.angles.0' },
      { src: music2, altKey: 'gallery.music.angles.1' },
      { src: music3, altKey: 'gallery.music.angles.2' },
      { src: music4, altKey: 'gallery.music.angles.3' },
    ],
  },
];

export const sketches: SketchItem[] = [
  { src: sketch1, captionKey: 'sketches.items.0.caption', altKey: 'sketches.items.0.alt' },
  { src: sketch2, captionKey: 'sketches.items.1.caption', altKey: 'sketches.items.1.alt' },
  { src: sketch3, captionKey: 'sketches.items.2.caption', altKey: 'sketches.items.2.alt' },
  { src: sketch4, captionKey: 'sketches.items.3.caption', altKey: 'sketches.items.3.alt' },
  { src: sketch5, captionKey: 'sketches.items.4.caption', altKey: 'sketches.items.4.alt' },
  { src: sketch6, captionKey: 'sketches.items.5.caption', altKey: 'sketches.items.5.alt' },
  { src: sketch7, captionKey: 'sketches.items.6.caption', altKey: 'sketches.items.6.alt' },
  { src: sketch8, captionKey: 'sketches.items.7.caption', altKey: 'sketches.items.7.alt' },
];
