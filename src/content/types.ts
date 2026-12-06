export type Locale = 'kk' | 'ru' | 'en';

export type Dict = { [K in keyof typeof import('./locales/en').default]: unknown } & {
  meta: { title: string; description: string };
  nav: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    creative: string;
    contact: string;
    language: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    name: string;
    role: string;
    intro: string;
    viewProjects: string;
    contact: string;
    goal: string;
    pauseMotion: string;
    resumeMotion: string;
  };
  vinyl: {
    title: string;
    subtitle: string;
    load: string;
    loading: string;
    play: string;
    pause: string;
    openSpotify: string;
    note: string;
  };
  about: {
    artTitle: string;
    title: string;
    body: string;
    strengthsTitle: string;
    strengths: string[];
  };
  projects: {
    technologies: string;
    title: string;
    subtitle: string;
    sourceCode: string;
    items: {
      lms: ProjectItem;
      ranobe: ProjectItem;
      oop: ProjectItem;
    };
  };
  experience: {
    title: string;
    educationTitle: string;
    learningTitle: string;
    learningNote: string;
    education: Entry[];
    courses: Entry[];
    learning: Entry[];
  };
  gallery: {
    resumeRotation: string;
    pauseRotation: string;
    previousWork: string;
    nextWork: string;
    title: string;
    subtitle: string;
    open: string;
    close: string;
    prev: string;
    next: string;
    angleOf: (a: number, n: number) => string;
    works: {
      cabin: Work;
      village: Work;
      music: Work;
      surge: Work;
      hornet: Work;
    };
  };
  sketches: {
    title: string;
    subtitle: string;
    open: string;
    close: string;
    prev: string;
    next: string;
    counterOf: (a: number, n: number) => string;
    items: { caption: string; alt: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    github: string;
    privacyTitle: string;
    privacyBody: string;
  };
  footer: { rights: string };
};

interface ProjectItem {
  title: string;
  role: string;
  description: string;
  tags: string[];
}

interface Entry {
  title: string;
  detail: string;
}

interface Work {
  title: string;
  angles: string[];
}
