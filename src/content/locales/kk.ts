import type { Dict } from '../types';

const kk: Dict = {
  meta: {
    title: 'Мадияр Семей — Junior Java Backend әзірлеуші',
    description:
      'Мадияр Семейдің портфолиосы, junior Java backend әзірлеуші. Spring Boot, PostgreSQL және REST API жобалары, бастапқы коды GitHubте.',
  },
  nav: {
    home: 'Басты бет',
    about: 'Мен туралы',
    projects: 'Жобалар',
    experience: 'Тәжірибе',
    creative: 'Шығармашылық',
    contact: 'Байланыс',
    language: 'Тіл',
    openMenu: 'Мәзірді ашу',
    closeMenu: 'Мәзірді жабу',
  },
  hero: {
    name: 'Мадияр Семей',
    role: 'Junior Java Backend әзірлеуші',
    intro:
      'Мен Java және Spring Boot негізінде backend қызметтерін жазамын: таза REST API, PostgreSQL-дегі деректер және маңызды нәрселерді тесттеу. Java backend стажировкасын іздеп жүрмін.',
    viewProjects: 'Жобаларды көру',
    contact: 'Байланысу',
    goal: 'Мақсат: Java backend стажировкасын табу',
  },
  vinyl: {
    title: 'Винил ойнатқышта',
    subtitle: 'Код жазғанда тыңдайтын плейлистім',
    load: 'Ойнатқышты жүктеу',
    loading: 'Ойнатқыш жүктелуде…',
    play: 'Ойнату',
    pause: 'Тоқтата тұру',
    openSpotify: 'Spotify-та ашу',
    note: 'Ойнатуды Spotify қамтамасыз етеді, әдепкі бойынша үнсіз басталады. Сіз батырманы бассаңыз ғана ештеңе жүктелмейді.',
  },
  about: {
    title: 'Мен туралы',
    body: 'Мен ҚБТУ-дың «Компьютерлік инженерия және әзірлеу» бағдарламасының студентімін, Java-дағы backend әзірлеуге бағытталғанмын. Тәжірибемнің көп бөлігін BITLAB Academy курстары мен университеттегі топтық жобалардан алдым: REST қызметтері, PostgreSQL және бірлесіп код қарау.',
    strengthsTitle: 'Менің күшті жақтам',
    strengths: [
      'Java және объектіге бағытталған жобалау',
      'Spring Boot және REST API',
      'PostgreSQL және реляциялық модельдеу',
      'Код қарау және топпен жұмыс',
    ],
  },
  projects: {
    title: 'Жобалар',
    subtitle: 'Жұмыс стилімді көрсететін үш жоба',
    sourceCode: 'GitHub-те бастапқы кодты көру',
    items: {
      lms: {
        title: 'Learning Platform Backend',
        role: 'BITLAB Academy стажировкасының жобасы',
        description:
          'BITLAB стажировкасы кезінде жасалған оқыту платформасының бэкенді: Spring Boot-тағы REST API, PostgreSQL-дегі курс пен жазылу логикасы, рөлдік рұқсаттар және негізгі ағындарды қамтитын тесттер.',
        tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Рұқсаттарды басқару', 'Тесттеу'],
      },
      ranobe: {
        title: 'Ranobe Reader',
        role: 'BITLAB курсының жеке жобасы',
        description:
          'Роман мен ранобэ оқуға арналған қызмет: бетбелгілер, бағалар және тоқтаған жерден жалғастыру. Бэкенді Spring Boot, деректер PostgreSQL-де.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Бетбелгілер', 'Бағалар'],
      },
      oop: {
        title: 'University System',
        role: 'Топтық оқу жобасы',
        description:
          'Университетті басқару жүйесі, топпен жасалған. Java Core және объектіге бағытталған жобалау; мен жобалауға қатысып, тапсырмаларды үйлестірдім және әріптестерімнің кодын қарадым.',
        tags: ['Java Core', 'ООП жобалау', 'Топтық жұмыс', 'Код қарау'],
      },
    },
  },
  experience: {
    title: 'Тәжірибе және білім',
    educationTitle: 'Білім',
    learningTitle: 'Таңдамалы оқу',
    learningNote: 'Өз бетінше алған курстар мен тәжірибе; бұлардың бәрі ҚБТУ пәндері емес.',
    education: [
      {
        title: 'ҚБТУ — Қазақстан-Британ техникалық университеті',
        detail: '«Компьютерлік инженерия және әзірлеу», бакалавриат',
      },
      {
        title: 'Жамбыл ауылындағы №2 орта мектебі',
        detail: 'Средняя школа № 2 в селе Жамбыл',
      },
    ],
    courses: [
      {
        title: 'BITLAB Academy — Java Developer курсы',
        detail: 'Курсты аяқтап, сертификат алдым',
      },
      {
        title: 'BITLAB Academy-де Java стажировкасы',
        detail: 'Стажер ретінде Learning Platform Backend жобасын жасадым',
      },
    ],
    learning: [
      {
        title: 'Объектіге бағытталған программалау',
        detail: 'Жобалау паттерндері, класстар байланысы, таза интерфейстер',
      },
      { title: 'Go курсы', detail: 'Тіл негіздері және шағын backend жаттығулары' },
      { title: '3D модельдеу тәжірибесі', detail: 'Autodesk 3ds Max, өз бетінше' },
    ],
  },
  gallery: {
    title: 'Шығармашылық',
    subtitle: 'Autodesk 3ds Max-та жасалған 3D көріністер және қағаздағы эскиздер',
    open: 'Ашу',
    close: 'Көрінісін жабу',
    prev: 'Алдыңғы ракурс',
    next: 'Келесі ракурс',
    angleOf: (a: number, n: number) => `${a}-ракурс, барлығы ${n}`,
    works: {
      cabin: {
        title: 'Woodland Cabin',
        angles: [
          'Woodland Cabin — үй мен алаңның алдыңғы көрінісі',
          'Woodland Cabin — ағаш қабырғалардың бүйір көрінісі',
          'Woodland Cabin — шатыр мен ағаштардың артқы көрінісі',
          'Woodland Cabin — кіреберіс пен баспалдақтардың жақыннан көрінісі',
        ],
      },
      village: {
        title: 'Winter Village at Night',
        angles: [
          'Winter Village at Night — қараңғы аспан астындағы жарық ауыл',
          'Winter Village at Night — жарық терезелері бар көше',
          'Winter Village at Night — қар астындағы шатырлар',
          'Winter Village at Night — бүкіл көріністің жалпы жоспары',
        ],
      },
      music: {
        title: 'Music Room Interior',
        angles: [
          'Music Room Interior — пианино мен орындықтары бар бөлме',
          'Music Room Interior — терезеге қарай көрініс',
          'Music Room Interior — плакаттар мен сөресі бар қабырға',
          'Music Room Interior — аспаппен бұрыш',
        ],
      },
    },
  },
  sketches: {
    title: 'Эскиздер',
    subtitle: 'Скетчбукымдағы сегіз сурет',
    open: 'Эскизді көру',
    close: 'Көрінісін жабу',
    prev: 'Алдыңғы эскиз',
    next: 'Келесі эскиз',
    counterOf: (a: number, n: number) => `${a} эскиз, барлығы ${n}`,
    items: [
      { caption: 'Эскиз 1', alt: 'Эскиз 1 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 2', alt: 'Эскиз 2 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 3', alt: 'Эскиз 3 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 4', alt: 'Эскиз 4 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 5', alt: 'Эскиз 5 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 6', alt: 'Эскиз 6 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 7', alt: 'Эскиз 7 — скетчбукымдағы қарындашпен салынған сурет' },
      { caption: 'Эскиз 8', alt: 'Эскиз 8 — скетчбукымдағы қарындашпен салынған сурет' },
    ],
  },
  contact: {
    title: 'Байланыс және құпиялық',
    subtitle: 'Менімен тезірек байланысудың жолы — электрондық пошта.',
    email: 'Эл. пошта',
    github: 'GitHub',
    privacyTitle: 'Құпиялық',
    privacyBody:
      'Бұл сайт сіз туралы ештеңе сақтамайды: форма, аналитика немесе cookie жоқ — браузердеңізде локally сақталатын жалғыз нәрсе — таңдалған тіл. Spotify ойнатқышы батырманы басқаннан кейін ғана жүктеледі, одан кейінгі ойнатуға Spotify-ның өз шарттары қолданылады.',
  },
  footer: {
    rights: 'Статикалық сайт ретінде жасалған. © 2025 Мадияр Семей.',
  },
};

export default kk;
