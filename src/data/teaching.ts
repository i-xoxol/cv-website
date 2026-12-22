import type { Localized } from "./types";

export interface CurrentCourse {
  code: string;
  title: string;
  level: Localized;
  term: Localized;
  description: Localized;
  publicMaterials?: { label: Localized; href: string }[];
}

const undergraduate: Localized = { en: "Undergraduate", uk: "Бакалаврат" };
const fall2026: Localized = { en: "Fall 2026", uk: "осінь 2026" };

/** Courses assigned for Fall 2026. Full course repositories are private. */
export const currentCourses: CurrentCourse[] = [
  {
    code: "CY-212 / ITI-212",
    title: "Web Development in UNIX",
    level: undergraduate,
    term: fall2026,
    description: {
      en: "Students build a responsive web application on UNIX, from accessible HTML and CSS through JavaScript, server-side code and SQL. They use Git, validate form input, manage sessions and deploy their work.",
      uk: "Студенти створюють адаптивний вебзастосунок в UNIX, від доступного інтерфейсу на HTML і CSS до JavaScript, серверного коду та SQL. Вони працюють із Git, перевіряють дані форм, керують сесіями й розгортають застосунок.",
    },
  },
  {
    code: "CY-221",
    title: "Foundations of Cybersecurity",
    level: undergraduate,
    term: fall2026,
    description: {
      en: "Students work through security incidents, identify what is at risk and decide how to respond. They explain the same decision to technical colleagues and to people who use the system.",
      uk: "Студенти розбирають інциденти, визначають, що під загрозою, і обирають спосіб реагування. Потім пояснюють своє рішення технічним фахівцям і користувачам системи.",
    },
  },
  {
    code: "CY-410",
    title: "Software and System Security",
    level: undergraduate,
    term: fall2026,
    description: {
      en: "In labs and a final project, students model threats, design access controls and evaluate software security. One lab follows a user from registration through login, session management and logout.",
      uk: "У лабораторних роботах і підсумковому проєкті студенти моделюють загрози, проєктують контроль доступу та оцінюють безпеку ПЗ. Одна з робіт охоплює шлях користувача від реєстрації та входу до керування сесією й виходу.",
    },
    publicMaterials: [
      {
        label: { en: "Authentication lab (educational example)", uk: "Лабораторна з автентифікації (навчальний приклад)" },
        href: "https://github.com/i-xoxol/AuthModuleLab",
      },
    ],
  },
  {
    code: "CY-424",
    title: "Emerging Trends in Cybersecurity",
    level: undergraduate,
    term: fall2026,
    description: {
      en: "Students examine how AI can support defenders and where AI applications introduce risk. Cases cover language models, retrieval systems, AI agents, software supply chains, cloud identity and critical infrastructure.",
      uk: "Студенти вивчають, як ШІ допомагає фахівцям із захисту й які ризики виникають у застосунках зі ШІ. Приклади охоплюють мовні моделі, пошукові системи, ШІ-агентів, ланцюги постачання ПЗ, хмарні облікові записи й критичну інфраструктуру.",
    },
  },
];

export interface PortfolioCourse {
  code?: string;
  title: string;
}

export interface PortfolioGroup {
  id: string;
  label: Localized;
  note?: Localized;
  courses: PortfolioCourse[];
}

export const teachingPortfolio: PortfolioGroup[] = [
  {
    id: "graduate",
    label: { en: "Graduate courses at Sacred Heart University", uk: "Магістерські курси в Sacred Heart University" },
    courses: [
      { code: "CS/CY 626", title: "Introduction to Cybersecurity" },
      { code: "CS 627", title: "System Security" },
      { code: "CS/CY 660", title: "Special Topics in Cybersecurity" },
      { code: "CY 680", title: "Cybersecurity Practicum" },
      { code: "CS 690", title: "Thesis I" },
      { code: "CY 691", title: "Thesis II" },
    ],
  },
  {
    id: "undergraduate",
    label: {
      en: "Undergraduate courses and supervision at Sacred Heart University",
      uk: "Бакалаврські курси та керівництво в Sacred Heart University",
    },
    courses: [
      { code: "CS 241", title: "C Programming Concepts" },
      { code: "CSE/CY 125", title: "Explorations" },
      { code: "CY 413", title: "Internship in Cybersecurity" },
      { code: "CY 414", title: "Directed Research" },
      { code: "CY 417/418", title: "Cybersecurity Capstone I and II" },
      { code: "CY 419", title: "Cooperative Studies" },
    ],
  },
  {
    id: "earlier",
    label: { en: "Earlier teaching", uk: "Попередній викладацький досвід" },
    courses: [
      { title: "Foundations of Intelligent Systems (Rochester Institute of Technology)" },
      { title: "Computer Systems (Rochester Institute of Technology)" },
      { title: "Object-Oriented Programming (Igor Sikorsky Kyiv Polytechnic Institute)" },
    ],
  },
];

export const teachingStatement: Localized = {
  en: "My courses connect security concepts with practical work. Students build and analyze systems, evaluate evidence, explain tradeoffs and communicate recommendations. Assignments include guided cases, programming, controlled security labs, research briefs, demonstrations and capstone projects.",
  uk: "Мої курси поєднують концепції безпеки з практичною роботою. Студенти створюють та аналізують системи, оцінюють докази, пояснюють компроміси та формулюють рекомендації. Завдання включають кейси з супроводом, програмування, контрольовані лабораторні з безпеки, дослідницькі огляди, демонстрації та капстоун-проєкти.",
};

export const teachingMethods: { title: Localized; body: Localized }[] = [
  {
    title: { en: "Build and analyze", uk: "Створити та проаналізувати" },
    body: {
      en: "In the authentication lab, students write working software and then examine the design choices that affect how it protects user accounts.",
      uk: "У лабораторній з автентифікації студенти створюють програму й аналізують, як обрані рішення впливають на захист облікових записів.",
    },
  },
  {
    title: { en: "Controlled labs", uk: "Контрольовані лабораторні" },
    body: {
      en: "Security exercises run in isolated environments with fictional data, which lets students try real techniques without touching real systems.",
      uk: "Вправи з безпеки виконуються в ізольованих середовищах з вигаданими даними, тож студенти пробують реальні техніки, не зачіпаючи реальних систем.",
    },
  },
  {
    title: { en: "Evidence and explanation", uk: "Докази та пояснення" },
    body: {
      en: "Research briefs and presentations ask students to support a security recommendation with evidence and explain it to the audience that has to act on it.",
      uk: "Дослідницькі огляди та презентації вимагають підкріпити рекомендацію з безпеки доказами й пояснити її тим, хто має діяти відповідно до неї.",
    },
  },
];

export const mentoring = {
  kinds: [
    { en: "Undergraduate capstone projects", uk: "Бакалаврські капстоун-проєкти" },
    { en: "Independent and directed research", uk: "Самостійні дослідження та дослідження під керівництвом викладача" },
    { en: "Graduate theses", uk: "Магістерські дипломні роботи" },
    { en: "Internships and cooperative studies", uk: "Стажування та кооперативне навчання" },
    { en: "Cybersecurity practicum", uk: "Практикум з кібербезпеки" },
  ] as Localized[],
  example: {
    en: "Owen Weissman presented a privacy-messenger project at Sacred Heart's 2025 Academic Festival. That work fed into G.H.O.S.T., which was published at ICISSP 2026 with Owen as a coauthor.",
    uk: "Овен Вайсман представив проєкт приватного месенджера на Академічному фестивалі Sacred Heart 2025 року. Ця робота стала частиною G.H.O.S.T., опублікованої на ICISSP 2026, де Овен є співавтором.",
  } as Localized,
  invitation: {
    en: "Students interested in research in these areas are welcome to email me to talk about their interests.",
    uk: "Студенти, яких цікавлять дослідження в цих напрямах, можуть написати мені, щоб обговорити свої інтереси.",
  } as Localized,
};
