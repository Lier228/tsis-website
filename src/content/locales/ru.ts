import type { Dict } from '../types';

const ru: Dict = {
  meta: {
    title: 'Мадияр Семей — младший Java-разработчик (backend)',
    description:
      'Портфолио Мадияра Семея, младшего Java-разработчика. Проекты на Spring Boot, PostgreSQL и REST API с исходным кодом на GitHub.',
  },
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    projects: 'Проекты',
    experience: 'Опыт',
    creative: 'Творчество',
    contact: 'Контакты',
    language: 'Язык',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
  },
  hero: {
    name: 'Мадияр Семей',
    role: 'Младший Java-разработчик (backend)',
    intro:
      'Пишу backend-сервисы на Java и Spring Boot: чистые REST API, данные в PostgreSQL и тесты для действительно важного. Ищу стажировку по Java backend.',
    viewProjects: 'Посмотреть проекты',
    contact: 'Связаться',
    goal: 'Цель: найти стажировку по Java backend',
  },
  vinyl: {
    title: 'На виниловом проигрывателе',
    subtitle: 'Плейлист, под который я пишу код',
    load: 'Загрузить плеер',
    loading: 'Загружаю плеер…',
    play: 'Воспроизвести',
    pause: 'Пауза',
    openSpotify: 'Открыть в Spotify',
    note: 'Воспроизведение обеспечивает Spotify, звук по умолчанию выключен. Ничего не загружается, пока вы не нажмёте кнопку.',
  },
  about: {
    title: 'Обо мне',
    body: 'Студент КБТУ по направлению «Компьютерная инженерия и разработка», специализируюсь на backend-разработке на Java. Основную практику получил в BITLAB Academy и в командных проектах в университете: REST-сервисы, PostgreSQL и совместные ревью кода.',
    strengthsTitle: 'Мои сильные стороны',
    strengths: [
      'Java и объектно-ориентированное проектирование',
      'Spring Boot и REST API',
      'PostgreSQL и реляционное моделирование',
      'Ревью кода и командная работа',
    ],
  },
  projects: {
    title: 'Проекты',
    subtitle: 'Три проекта, которые показывают мой подход к работе',
    sourceCode: 'Исходный код на GitHub',
    items: {
      lms: {
        title: 'Learning Platform Backend',
        role: 'Проект стажировки в BITLAB Academy',
        description:
          'Бэкенд платформы обучения, созданный во время стажировки в BITLAB: REST API на Spring Boot, логика курсов и записей на PostgreSQL, ролевой доступ и тесты основных сценариев.',
        tags: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Контроль доступа', 'Тестирование'],
      },
      ranobe: {
        title: 'Ranobe Reader',
        role: 'Индивидуальный проект курса BITLAB',
        description:
          'Сервис для чтения новелл и ранобэ: закладки, оценки и продолжение с того же места. Бэкенд на Spring Boot, данные — в PostgreSQL.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Закладки', 'Оценки'],
      },
      oop: {
        title: 'University System',
        role: 'Командный учебный проект',
        description:
          'Система управления университетом, выполненная в команде. Java Core и объектно-ориентированное проектирование; я участвовал в проектировании, координировал задачи и проводил ревью кода однокурсников.',
        tags: ['Java Core', 'ООП', 'Командная работа', 'Ревью кода'],
      },
    },
  },
  experience: {
    title: 'Опыт и образование',
    educationTitle: 'Образование',
    learningTitle: 'Избранное обучение',
    learningNote: 'Курсы и практика, пройденные самостоятельно; это не все предметы КБТУ.',
    education: [
      {
        title: 'КБТУ — Казахстанско-Британский технический университет',
        detail: '«Компьютерная инженерия и разработка», бакалавриат',
      },
      {
        title: 'Средняя школа № 2 в селе Жамбыл',
        detail: 'Жамбыл ауылындағы №2 орта мектебі',
      },
    ],
    courses: [
      {
        title: 'BITLAB Academy — курс Java Developer',
        detail: 'Прошёл курс и получил сертификат об окончании',
      },
      {
        title: 'Стажировка по Java в BITLAB Academy',
        detail: 'Разработал Learning Platform Backend в качестве стажёра',
      },
    ],
    learning: [
      {
        title: 'Объектно-ориентированное программирование',
        detail: 'Паттерны проектирования, связи классов, чистые интерфейсы',
      },
      { title: 'Курс по Go', detail: 'Основы языка и небольшие backend-упражнения' },
      { title: 'Практика 3D-моделирования', detail: 'Autodesk 3ds Max, самостоятельно' },
    ],
  },
  gallery: {
    title: 'Творчество',
    subtitle: '3D-сцены в Autodesk 3ds Max и скетчи на бумаге',
    open: 'Открыть',
    close: 'Закрыть просмотр',
    prev: 'Предыдущий ракурс',
    next: 'Следующий ракурс',
    angleOf: (a: number, n: number) => `Ракурс ${a} из ${n}`,
    works: {
      cabin: {
        title: 'Woodland Cabin',
        angles: [
          'Woodland Cabin — вид на домик и поляну спереди',
          'Woodland Cabin — вид на деревянные стены сбоку',
          'Woodland Cabin — вид на крышу и деревья сзади',
          'Woodland Cabin — вход и ступени крупным планом',
        ],
      },
      village: {
        title: 'Winter Village at Night',
        angles: [
          'Winter Village at Night — деревня с огнями под тёмным небом',
          'Winter Village at Night — улица с освещёнными окнами',
          'Winter Village at Night — крыши под снегом',
          'Winter Village at Night — общий план всей сцены',
        ],
      },
      music: {
        title: 'Music Room Interior',
        angles: [
          'Music Room Interior — комната с пианино и креслами',
          'Music Room Interior — вид в сторону окна',
          'Music Room Interior — стена с постерами и полкой',
          'Music Room Interior — угол с инструментом',
        ],
      },
    },
  },
  sketches: {
    title: 'Скетчи',
    subtitle: 'Восемь рисунков из моего скетчбука',
    open: 'Смотреть скетч',
    close: 'Закрыть просмотр',
    prev: 'Предыдущий скетч',
    next: 'Следующий скетч',
    counterOf: (a: number, n: number) => `Скетч ${a} из ${n}`,
    items: [
      { caption: 'Скетч 1', alt: 'Скетч 1 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 2', alt: 'Скетч 2 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 3', alt: 'Скетч 3 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 4', alt: 'Скетч 4 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 5', alt: 'Скетч 5 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 6', alt: 'Скетч 6 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 7', alt: 'Скетч 7 — карандашный рисунок из моего скетчбука' },
      { caption: 'Скетч 8', alt: 'Скетч 8 — карандашный рисунок из моего скетчбука' },
    ],
  },
  contact: {
    title: 'Контакты и конфиденциальность',
    subtitle: 'Быстрее всего связаться со мной по электронной почте.',
    email: 'Эл. почта',
    github: 'GitHub',
    privacyTitle: 'Конфиденциальность',
    privacyBody:
      'Сайт ничего о вас не сохраняет: нет форм, аналитики или cookie — единственное, что хранится локально в браузере, это выбранный язык. Плеер Spotify загружается только после нажатия кнопки, а затем при воспроизведении действуют условия Spotify.',
  },
  footer: {
    rights: 'Собрано как статический сайт. © 2025 Мадияр Семей.',
  },
};

export default ru;
