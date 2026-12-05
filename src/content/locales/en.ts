export default {
  meta: {
    title: 'Madiyar Semey — Junior Java Backend Developer',
    description:
      'Portfolio of Madiyar Semey, a junior Java backend developer. Spring Boot, PostgreSQL, and REST API projects with source code on GitHub.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    creative: 'Creative Work',
    contact: 'Contact',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    name: 'Madiyar Semey',
    role: 'Junior Java Backend Developer',
    intro:
      'I build backend services in Java and Spring Boot, with a focus on clean REST APIs, relational data in PostgreSQL, and testing the things that matter. I am looking for a Java backend internship.',
    viewProjects: 'View projects',
    contact: 'Contact',
    goal: 'Goal: find a Java backend internship',
  },
  vinyl: {
    title: 'On the record player',
    subtitle: 'A playlist I keep on while coding',
    load: 'Load player',
    loading: 'Loading player…',
    play: 'Play',
    pause: 'Pause',
    openSpotify: 'Open in Spotify',
    note: 'Playback is provided by Spotify and starts silent. Nothing loads until you press the button.',
  },
  about: {
    title: 'About',
    body: 'I am a Computer Engineering student at KBTU working toward backend development in Java. Most of my practice comes from BITLAB Academy courses and team projects at the university, where I have built REST services, worked with PostgreSQL, and learned to review code with others.',
    strengthsTitle: 'Where I am strongest',
    strengths: [
      'Java and object-oriented design',
      'Spring Boot and REST APIs',
      'PostgreSQL and relational modeling',
      'Code review and team coordination',
    ],
  },
  projects: {
    title: 'Projects',
    subtitle: 'Three projects that show how I work',
    sourceCode: 'View source on GitHub',
    items: {
      lms: {
        title: 'Learning Platform Backend',
        role: 'BITLAB Academy internship project',
        description:
          'A backend for a learning platform built during my BITLAB internship: REST APIs in Spring Boot, course and enrollment logic on PostgreSQL, role-based access control, and tests covering the main flows.',
        tags: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Access control', 'Testing'],
      },
      ranobe: {
        title: 'Ranobe Reader',
        role: 'Individual BITLAB course project',
        description:
          'A reading service for novels and light novels. Readers keep bookmarks, rate titles, and pick up where they left off; the backend is Spring Boot with PostgreSQL handling the data.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Bookmarks', 'Ratings'],
      },
      oop: {
        title: 'University System',
        role: 'Team academic project',
        description:
          'A university management system built as a team. Java Core with object-oriented design throughout; I shared the design work, coordinated tasks, and reviewed the code my teammates wrote.',
        tags: ['Java Core', 'OOP design', 'Teamwork', 'Code review'],
      },
    },
  },
  experience: {
    title: 'Experience & Education',
    educationTitle: 'Education',
    learningTitle: 'Selected Learning',
    learningNote:
      'Courses and practice I have taken on my own; these are not all KBTU subjects.',
    education: [
      {
        title: 'KBTU — Kazakh-British Technical University',
        detail: 'Computer Engineering and Software, bachelor’s program',
      },
      {
        title: 'Secondary School No. 2 in Zhambyl Village',
        detail: 'Жамбыл ауылындағы №2 орта мектебі',
      },
    ],
    courses: [
      {
        title: 'BITLAB Academy — Java Developer course',
        detail: 'Completed the course and earned the completion certificate',
      },
      {
        title: 'Java internship at BITLAB Academy',
        detail: 'Built the Learning Platform Backend as an intern',
      },
    ],
    learning: [
      {
        title: 'Object-oriented programming',
        detail: 'Design patterns, class relationships, and clean interfaces',
      },
      { title: 'Go course', detail: 'Language basics and small backend exercises' },
      { title: '3D modeling practice', detail: 'Autodesk 3ds Max, self-directed' },
    ],
  },
  gallery: {
    title: 'Creative Work',
    subtitle: '3D scenes made in Autodesk 3ds Max, and sketches on paper',
    open: 'Open',
    close: 'Close viewer',
    prev: 'Previous angle',
    next: 'Next angle',
    angleOf: (a: number, n: number) => `Angle ${a} of ${n}`,
    works: {
      cabin: {
        title: 'Woodland Cabin',
        angles: [
          'Woodland Cabin — front view of the cabin and clearing',
          'Woodland Cabin — side view of the timber walls',
          'Woodland Cabin — rear view of the roof and trees',
          'Woodland Cabin — detail of the entrance and steps',
        ],
      },
      village: {
        title: 'Winter Village at Night',
        angles: [
          'Winter Village at Night — village lit under a dark sky',
          'Winter Village at Night — street view with lit windows',
          'Winter Village at Night — rooftops under snow',
          'Winter Village at Night — wide view of the whole scene',
        ],
      },
      music: {
        title: 'Music Room Interior',
        angles: [
          'Music Room Interior — room with piano and seating',
          'Music Room Interior — view toward the window',
          'Music Room Interior — wall with posters and shelf',
          'Music Room Interior — corner with the instrument',
        ],
      },
    },
  },
  sketches: {
    title: 'Sketches',
    subtitle: 'Eight drawings from my sketchbook',
    open: 'View sketch',
    close: 'Close viewer',
    prev: 'Previous sketch',
    next: 'Next sketch',
    counterOf: (a: number, n: number) => `Sketch ${a} of ${n}`,
    items: [
      { caption: 'Sketch 1', alt: 'Sketch 1 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 2', alt: 'Sketch 2 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 3', alt: 'Sketch 3 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 4', alt: 'Sketch 4 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 5', alt: 'Sketch 5 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 6', alt: 'Sketch 6 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 7', alt: 'Sketch 7 — pencil drawing from my sketchbook' },
      { caption: 'Sketch 8', alt: 'Sketch 8 — pencil drawing from my sketchbook' },
    ],
  },
  contact: {
    title: 'Contact & Privacy',
    subtitle: 'The fastest way to reach me is by email.',
    email: 'Email',
    github: 'GitHub',
    privacyTitle: 'Privacy',
    privacyBody:
      'This site stores nothing about you. There are no forms, analytics, or cookies — the only thing saved locally in your browser is your language choice. The Spotify player loads only after you press the button, and then Spotify’s own terms apply to playback.',
  },
  footer: {
    rights: 'Built as a static site. © 2025 Madiyar Semey.',
  },
};
