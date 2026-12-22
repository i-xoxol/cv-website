import type { Locale } from "./types";

const en = {
  skip: "Skip to content",
  nav: {
    about: "About",
    research: "Research",
    teaching: "Teaching",
    publications: "Publications",
    projects: "Projects",
    cv: "CV",
    contact: "Contact",
  },
  menu: "Menu",
  closeMenu: "Close",
  mainNav: "Main navigation",
  switchLanguage: "Українська",
  switchLanguageLabel: "Читати українською",
  cta: {
    research: "Explore research",
    teaching: "Explore teaching",
    publications: "View publications",
    cv: "Download CV",
    allPublications: "All publications",
    allTeaching: "Teaching portfolio",
    htmlCv: "Read the CV online",
  },
  emailLabel: "Email",
  hero: {
    figureCaption:
      "Each of four hops splits into three branches. The highlighted path leads to one real delivery among 80 decoys.",
    figureTitle: "Decoy routing tree with one real route",
  },
  featured: {
    heading: "Featured paper",
    entropyTitle: "Recipient entropy in simulation",
    entropyCaption:
      "Shannon entropy of the apparent recipient set, by routing depth and branching factor, from the public simulation results (1,000 simulated recipients, 1,000 runs per setting). The dashed line is the maximum possible, log₂ 1000 ≈ 9.97 bits.",
    depth: "Routing depth",
    bits: "bits",
    branching: "Branching",
  },
  sections: {
    teaching: "Teaching",
    teachingIntro: "Undergraduate courses · Fall 2026",
    publications: "Selected publications",
    research: "Research areas",
    projects: "Projects",
    projectsIntro: "Open code for reproducing research and teaching authentication.",
    grants: "Grants and sponsored research",
    mentoring: "Student mentoring",
    talks: "Talks and service",
    honors: "Honors and awards",
    experience: "Academic and professional experience",
    education: "Education",
    personal: "Outside work",
    contact: "Contact",
    profiles: "Profiles",
  },
  research: {
    question: "Question",
    method: "Method",
    output: "Research outcomes",
    related: "Related papers",
    status: {
      published: "Published",
      ongoing: "Ongoing",
      "in-progress": "Work in progress",
    },
  },
  pub: {
    doi: "DOI",
    publisher: "Publisher page",
    pdf: "PDF",
    code: "Code and data",
    preprint: "Preprint",
    types: {
      journal: "Journal articles",
      conference: "Conference papers",
      preprint: "Preprints",
      dissertation: "Dissertation",
      report: "Reports",
    },
    typeSingular: {
      journal: "Journal article",
      conference: "Conference paper",
      preprint: "Preprint",
      dissertation: "Dissertation",
      report: "Report",
    },
    count: (n: number) => (n === 1 ? "1 item" : `${n} items`),
    pageTitle: "Publications",
    pageIntro:
      "Search my research or browse by type. Each group starts with the most recent work.",
    search: "Search by title, author, venue or year",
    accepted: "Accepted",
    reset: "Clear filters",
    none: "No matching publications.",
    filterLabel: "Show",
    all: "All",
    source: "Published papers link to their DOI where available.",
  },
  teaching: {
    pageTitle: "Teaching",
    pageIntro:
      "Undergraduate and graduate courses in computing and cybersecurity at Sacred Heart University, with supervision of research, capstone and thesis students.",
    current: "Fall 2026 courses",
    approach: "How I teach",
    portfolio: "Teaching portfolio",
    portfolioNote:
      "Other courses and research supervision. See the university catalog for current offerings.",
    publicMaterials: "Public material",
    privateNote:
      "Enrolled students can find course materials on the university’s learning platform.",
    mentoringKinds: "Kinds of supervision",
  },
  contact: {
    intro: "For research collaborations, student projects or speaking invitations, email me or use the form.",
    previewIntro: "Email is the quickest way to reach me. You can test the form here. Email delivery is disabled in the preview.",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I will reply by email.",
    previewSent: "Test submission accepted. Email delivery is disabled in the preview.",
    failed: "The message could not be sent. Please email me directly instead.",
    invalid: "Check the highlighted fields and try again.",
  },
  cv: {
    pageTitle: "Curriculum vitae",
    updated: "Updated December 2026",
    download: "Download PDF",
    selectedPubs: "Publications",
    teachingLine: "Teaching",
  },
  footer: {
    note: "Built and maintained by Igor Khokhlov.",
  },
  meta: {
    homeTitle: "Dr. Igor Khokhlov | Cybersecurity, Sacred Heart University",
    homeDescription:
      "Igor Khokhlov is an Assistant Professor of Cybersecurity at Sacred Heart University. Explore his research on AI, messaging privacy and connected devices, courses, publications and CV.",
  },
};

export type UiStrings = typeof en;

const uk: UiStrings = {
  skip: "Перейти до змісту",
  nav: {
    about: "Про мене",
    research: "Дослідження",
    teaching: "Викладання",
    publications: "Публікації",
    projects: "Проєкти",
    cv: "CV",
    contact: "Контакти",
  },
  menu: "Меню",
  closeMenu: "Закрити",
  mainNav: "Головна навігація",
  switchLanguage: "English",
  switchLanguageLabel: "Read in English",
  cta: {
    research: "Дослідження",
    teaching: "Викладання",
    publications: "Публікації",
    cv: "CV англійською",
    allPublications: "Усі публікації",
    allTeaching: "Усі курси",
    htmlCv: "Переглянути CV онлайн",
  },
  emailLabel: "Email",
  hero: {
    figureCaption:
      "Маршрутизація G.H.O.S.T. — одне справжнє повідомлення (виділене) проходить деревом маскувальних доставок. Ескіз показує розгалуження 3 і глибину 4, тобто 81 доставку.",
    figureTitle: "Дерево маскувальної маршрутизації з одним справжнім маршрутом",
  },
  featured: {
    heading: "Стаття у фокусі",
    entropyTitle: "Ентропія отримувача в симуляції",
    entropyCaption:
      "Ентропія Шеннона для множини ймовірних отримувачів залежно від глибини маршрутизації та розгалуження, за публічними результатами симуляцій (1000 отримувачів, 1000 запусків на конфігурацію). Пунктир показує максимум, log₂ 1000 ≈ 9,97 біта.",
    depth: "Глибина маршрутизації",
    bits: "біт",
    branching: "Розгалуження",
  },
  sections: {
    teaching: "Викладання",
    teachingIntro: "Бакалаврат · осінь 2026",
    publications: "Вибрані публікації",
    research: "Напрями досліджень",
    projects: "Проєкти",
    projectsIntro: "Відкритий код для відтворення досліджень і вивчення автентифікації.",
    grants: "Гранти та спонсоровані дослідження",
    mentoring: "Наставництво студентів",
    talks: "Виступи та громадська діяльність",
    honors: "Відзнаки та нагороди",
    experience: "Академічний і професійний досвід",
    education: "Освіта",
    personal: "Поза роботою",
    contact: "Контакти",
    profiles: "Профілі",
  },
  research: {
    question: "Питання",
    method: "Метод",
    output: "Результати",
    related: "Пов'язані статті",
    status: {
      published: "Опубліковано",
      ongoing: "Триває",
      "in-progress": "Робота триває",
    },
  },
  pub: {
    doi: "DOI",
    publisher: "Сторінка видавця",
    pdf: "PDF",
    code: "Код і дані",
    preprint: "Препринт",
    types: {
      journal: "Статті в журналах",
      conference: "Конференційні статті",
      preprint: "Препринти",
      dissertation: "Дисертація",
      report: "Звіти",
    },
    typeSingular: {
      journal: "Стаття в журналі",
      conference: "Конференційна стаття",
      preprint: "Препринт",
      dissertation: "Дисертація",
      report: "Звіт",
    },
    count: (n: number) => `${n}`,
    pageTitle: "Публікації",
    pageIntro:
      "Шукайте праці за ключовими словами або оберіть тип публікації. У кожній групі найновіші роботи наведено першими.",
    search: "Пошук за назвою, автором, виданням або роком",
    accepted: "Прийнято",
    reset: "Скинути фільтри",
    none: "Публікацій не знайдено.",
    filterLabel: "Показати",
    all: "Усі",
    source: "Для опублікованих праць за наявності вказано DOI.",
  },
  teaching: {
    pageTitle: "Викладання",
    pageIntro:
      "Бакалаврські та магістерські курси з комп'ютерних наук і кібербезпеки в Sacred Heart University, а також керівництво дослідницькими, капстоун- та дипломними роботами студентів.",
    current: "Курси осені 2026",
    approach: "Як я викладаю",
    portfolio: "Викладацький досвід",
    portfolioNote:
      "Інші курси та наукове керівництво. Актуальні пропозиції дивіться в каталозі університету.",
    publicMaterials: "Публічні матеріали",
    privateNote:
      "Матеріали курсів доступні зарахованим студентам на навчальній платформі університету.",
    mentoringKinds: "Види керівництва",
  },
  contact: {
    intro: "Щоб обговорити наукову співпрацю, студентські проєкти чи запрошення на виступ, напишіть мені електронною поштою або через форму.",
    previewIntro: "Зі мною найшвидше зв’язатися електронною поштою. Форму можна протестувати. У цій версії надсилання листів вимкнено.",
    name: "Ваше ім'я",
    email: "Ваш email",
    message: "Повідомлення",
    send: "Надіслати повідомлення",
    sending: "Надсилання…",
    sent: "Повідомлення надіслано. Я відповім електронною поштою.",
    previewSent: "Тестове повідомлення прийнято. У цій версії надсилання листів вимкнено.",
    failed: "Не вдалося надіслати повідомлення. Будь ласка, напишіть мені напряму.",
    invalid: "Перевірте виділені поля та спробуйте ще раз.",
  },
  cv: {
    pageTitle: "Резюме (CV)",
    updated: "Оновлено у грудні 2026",
    download: "Завантажити PDF (EN)",
    selectedPubs: "Публікації",
    teachingLine: "Викладання",
  },
  footer: {
    note: "Сайт створює та підтримує Ігор Хохлов.",
  },
  meta: {
    homeTitle: "Д-р Ігор Хохлов | Кібербезпека, Sacred Heart University",
    homeDescription:
      "Ігор Хохлов, асистент-професор з кібербезпеки в Sacred Heart University. Дослідження ШІ для безпеки, якості даних, безпеки мобільних та IoT-систем і месенджерів, стійких до аналізу метаданих; курси, публікації та CV.",
  },
};

export const ui: Record<Locale, UiStrings> = { en, uk };

/** Path prefix for each locale. English lives at the root. */
export const localePrefix: Record<Locale, string> = { en: "", uk: "/uk" };

export function localePath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return `${localePrefix[locale]}${clean}` || "/";
}
