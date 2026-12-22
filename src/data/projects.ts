import type { Localized } from "./types";

export interface Project {
  id: string;
  name: string;
  kind: Localized;
  description: Localized;
  scope: Localized;
  links: { label: Localized; href: string }[];
}

export const projects: Project[] = [
  {
    id: "ghost",
    name: "G.H.O.S.T. simulation code and data",
    kind: { en: "Research artifact", uk: "Дослідницький артефакт" },
    description: {
      en: "Reproduce the ICISSP 2026 paper’s privacy and traffic estimates with Python simulations and CSV results. Explore how routing choices change recipient uncertainty, latency and relay incentives.",
      uk: "Симуляції на Python і результати у CSV до статті ICISSP 2026: вимірювання ентропії, експеримент з атакою перетину, змодельовані затримка й насичення, комунікаційні витрати та економіка токенів.",
    },
    scope: {
      en: "The repository contains simulation code. Latency and token balances are model estimates.",
      uk: "Лише артефакти симуляцій. Репозиторій не містить розгорнутої мережі обміну повідомленнями чи реалізації смарт-контракту Ethereum.",
    },
    links: [
      { label: { en: "Repository", uk: "Репозиторій" }, href: "https://github.com/i-xoxol/GHOST-paper-data" },
      { label: { en: "Paper (DOI)", uk: "Стаття (DOI)" }, href: "https://doi.org/10.5220/0014610100004061" },
    ],
  },
  {
    id: "authmodulelab",
    name: "Authentication Module Lab",
    kind: { en: "Teaching example", uk: "Навчальний приклад" },
    description: {
      en: "Follow registration, login and session handling in Python and Java examples. The lab includes a small Flask API, browser pages and unit tests.",
      uk: "Навчальні приклади автентифікації на Python і Java: реєстрація, хешування паролів із сіллю, вхід, вихід і керування сесіями, а також невеликий Flask API, вебсторінки та приклади модульних тестів.",
    },
    scope: {
      en: "For classroom use only. The example uses salted SHA-256, a local JSON file and in-memory sessions with no expiry.",
      uk: "Створено для вивчення архітектури автентифікації, а не для промислового використання. Паролі хешуються SHA-256 із сіллю, користувачі зберігаються в локальному JSON-файлі, а сесії тримаються в пам'яті без терміну дії.",
    },
    links: [{ label: { en: "Repository", uk: "Репозиторій" }, href: "https://github.com/i-xoxol/AuthModuleLab" }],
  },
];
