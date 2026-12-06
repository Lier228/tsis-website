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
    pauseMotion: 'Pause background',
    resumeMotion: 'Resume background',
    name: 'Madiyar Semey',
    role: 'Junior Java Backend Developer',
    intro:
      'I build backend services in Java and Spring Boot, with a focus on clean REST APIs, relational data in PostgreSQL, and testing the things that matter. I am looking for a Java backend internship.',
    viewProjects: 'View projects',
    contact: 'Contact',
    goal: 'Goal: find a Java backend internship',
  },
  vinyl: {
    title: 'My Spotify playlist',
    subtitle: 'A playlist I keep on while coding',
    load: 'Load player',
    loading: 'Loading player…',
    play: 'Play',
    pause: 'Pause',
    openSpotify: 'Open in Spotify',
    note: 'Playback is provided by Spotify and starts silent. Nothing loads until you press the button.',
  },
  about: {
    artTitle: 'Interactive ASCII sculpture: cube and vinyl record',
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
    technologies: 'Technologies',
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
      'Topics from my coursework and independent practice.',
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
    resumeRotation: 'Resume carousel rotation',
    pauseRotation: 'Pause carousel rotation',
    previousWork: 'Previous project',
    nextWork: 'Next project',
    title: 'Creative Work',
    subtitle: '3D scenes made in Autodesk 3ds Max, and sketches on paper',
    open: 'Open',
    close: 'Close viewer',
    prev: 'Previous angle',
    next: 'Next angle',
    angleOf: (a: number, n: number) => `Angle ${a} of ${n}`,
    works: {
      surge: { title: 'Surge', angles: ['Surge raising one robotic hand'] },
      hornet: { title: 'Hornet', angles: ['Hornet holding a needle', 'Hornet, second view', 'Hornet, third view'] },
      cabin: {
        title: 'Woodland Cabin',
        angles: [
          "Wooden cabin among pine trees on a grassy island",
        ],
      },
      village: {
        title: 'Winter Village at Night',
        angles: [
          "Snowy village houses under a starry sky",
          "Wide view of the village among snow-covered clearings and fir trees",
          "Street view of the inn and shop along the snowy road",
        ],
      },
      music: {
        title: 'Music Room Interior',
        angles: [
          "Teal chairs, a potted cactus and a basketball in the music room",
          'Overhead room layout',
          'Flag and character standee',
          'Speaker wall and chairs',
          'Projection screen and media shelves',
          'Bed and framed portraits',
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
      { caption: "Blue Glasses", alt: "Portrait with pale hair and round blue glasses" },
      { caption: "Character with a Bowl", alt: "Orange-haired character with pointed ears holding a bowl" },
      { caption: "Stylized Fox", alt: "Pencil drawing of a seated fox with several tails" },
      { caption: "Expression Studies", alt: "Two pencil portraits with different expressions" },
      { caption: "Cloaked Character", alt: "Cloaked figure with a flower in its hair" },
      { caption: "Hand Gesture Studies", alt: "Pencil studies of four hand gestures" },
      { caption: "Open Hand Study", alt: "Drawing of an open hand with construction lines" },
      { caption: "Rounded Cat", alt: "Rounded cat with pointed ears and a shaded shadow" },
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
    rights: 'Built as a static site. © 2026 Madiyar Semey.',
  },
};
