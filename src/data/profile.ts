import type { Localized } from "./types";

export const SITE_URL = "https://igor.khokhlov.org";
export const EMAIL = "khokhlovi@sacredheart.edu";
export const CV_PDF = "/Igor_Khokhlov_CV.pdf";

export const person = {
  name: { en: "Igor Khokhlov", uk: "Ігор Хохлов" } as Localized,
  honorific: { en: "Dr. Igor Khokhlov", uk: "Д-р Ігор Хохлов" } as Localized,
  title: {
    en: "Assistant Professor of Cybersecurity",
    uk: "Асистент-професор з кібербезпеки",
  } as Localized,
  unit: "School of Computing & Engineering",
  institution: "Sacred Heart University",
  location: { en: "Fairfield, Connecticut", uk: "Ферфілд, Коннектикут" } as Localized,
  intro: {
    en: "I study how AI can help people spot threats, when to trust a sensor, and what encrypted messages still reveal. My students explore these questions by building and testing software in the lab.",
    uk: "Я досліджую, як ШІ допомагає розпізнавати загрози, коли можна довіряти підключеним пристроям і що можна дізнатися навіть із зашифрованого повідомлення. Разом зі студентами ми перевіряємо ці ідеї в лабораторії.",
  } as Localized,
  bio: [
    {
      en: "I started out building software for Windows, Android and embedded devices. Working on phones led me to a question I pursued in my Ph.D. at Rochester Institute of Technology. When an app relies on a sensor, how do we know we can trust the reading and the device that produced it?",
      uk: "Я починав з розробки програм для Windows, Android і вбудованих систем. Працюючи з телефонами, я зацікавився питанням, яке згодом досліджував у дисертації в Рочестерському технологічному інституті. Якщо застосунок покладається на сенсор, як перевірити і надійність показника, і безпеку самого пристрою?",
    },
    {
      en: "After my doctorate, I worked with the software engineering team at RIT to extract useful details from vulnerability reports. In 2021 I joined Sacred Heart University, where I teach undergraduate and graduate students and advise the Cybersecurity Club.",
      uk: "Після захисту дисертації я разом із командою програмної інженерії RIT працював над автоматичним виділенням важливої інформації зі звітів про вразливості. З 2021 року викладаю в бакалавраті та магістратурі Sacred Heart University і консультую студентський клуб кібербезпеки.",
    },
  ] as Localized[],
};

export interface ExperienceItem {
  dates: Localized;
  role: Localized;
  place: string;
  note?: Localized;
}

export const experience: ExperienceItem[] = [
  {
    dates: { en: "2021 – present", uk: "2021 – дотепер" },
    role: { en: "Assistant Professor of Cybersecurity", uk: "Асистент-професор з кібербезпеки" },
    place: "Sacred Heart University, School of Computing & Engineering",
  },
  {
    dates: { en: "2020 – 2021", uk: "2020 – 2021" },
    role: { en: "Postdoctoral Research Scientist", uk: "Постдокторський науковий співробітник" },
    place: "Rochester Institute of Technology",
    note: { en: "Automated vulnerability intelligence", uk: "Автоматизована аналітика вразливостей" },
  },
  {
    dates: { en: "2018", uk: "2018" },
    role: { en: "Adjunct Lecturer", uk: "Викладач за сумісництвом" },
    place: "Rochester Institute of Technology",
  },
  {
    dates: { en: "2016 – 2020", uk: "2016 – 2020" },
    role: { en: "Ph.D. student and research assistant", uk: "Аспірант і науковий асистент" },
    place: "Rochester Institute of Technology",
    note: { en: "Advisor: Dr. Leon Reznik", uk: "Науковий керівник: д-р Леон Резнік" },
  },
  {
    dates: { en: "2013 – 2015", uk: "2013 – 2015" },
    role: { en: "Application developer and embedded team lead", uk: "Розробник і керівник команди вбудованих систем" },
    place: "Dynamo Development",
    note: { en: "Android development and Java native integration", uk: "Розробка для Android та інтеграція Java з нативним кодом" },
  },
  {
    dates: { en: "2008 – 2013", uk: "2008 – 2013" },
    role: { en: "Android and Windows application developer", uk: "Розробник застосунків для Android і Windows" },
    place: "EDAPS, JSC “KP OTI”",
  },
  {
    dates: { en: "2007 – 2008", uk: "2007 – 2008" },
    role: { en: "CCTV server engineer", uk: "Інженер серверів відеоспостереження" },
    place: "Incom Inc.",
  },
];

export const education: { degree: Localized; place: string; year: string }[] = [
  {
    degree: { en: "Ph.D., Computing and Information Sciences", uk: "Ph.D., Computing and Information Sciences" },
    place: "Rochester Institute of Technology",
    year: "2020",
  },
  {
    degree: { en: "Master's degree, Electronic Systems", uk: "Магістр, електронні системи" },
    place: "National Technical University of Ukraine “Igor Sikorsky Kyiv Polytechnic Institute”",
    year: "2007",
  },
  {
    degree: { en: "Bachelor's degree, Electronic Systems", uk: "Бакалавр, електронні системи" },
    place: "National Technical University of Ukraine “Igor Sikorsky Kyiv Polytechnic Institute”",
    year: "2005",
  },
];

export interface Grant {
  title: string;
  sponsor: string;
  href?: string;
  role: Localized;
  dates: string;
  kind: Localized;
}

const coPI: Localized = { en: "Co-Principal Investigator", uk: "Співкерівник проєкту (Co-PI)" };

export const grants: Grant[] = [
  {
    title: "Increasing Perseverance and Retention of Computing and Engineering Students Through Service",
    sponsor: "National Science Foundation · S-STEM #2221113",
    href: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2221113",
    role: coPI,
    dates: "2022 – 2027",
    kind: { en: "Education and student retention", uk: "Освіта та утримання студентів" },
  },
  {
    title: "Security Evaluation and Improvement of the Personal Cyberinfrastructure with New Tools and Education Development",
    sponsor: "CRDF Global",
    role: coPI,
    dates: "2021 – 2022",
    kind: { en: "Security research and education", uk: "Дослідження безпеки та освіта" },
  },
  {
    title: "Self-Learning Capabilities for Mission-Oriented Data Quality and Security Assurance in Military IoT Systems",
    sponsor: "U.S. Military Academy / Department of Defense",
    role: coPI,
    dates: "2020 – 2021",
    kind: { en: "Data quality and IoT security research", uk: "Дослідження якості даних і безпеки IoT" },
  },
];

export interface ServiceItem {
  date: Localized;
  title: Localized;
  context: Localized;
  href?: string;
}

export const honors: { year: string; title: Localized; sponsor: string }[] = [
  {
    year: "2020",
    title: { en: "Outstanding Student Paper Award", uk: "Відзнака за найкращу студентську статтю" },
    sponsor: "IEEE World Forum on Internet of Things",
  },
  {
    year: "2020",
    title: { en: "Student Complimentary Registration Grant", uk: "Грант на покриття реєстраційного внеску для студентів" },
    sponsor: "IEEE World Congress on Computational Intelligence",
  },
  {
    year: "2016 – 2020",
    title: { en: "Scholarship", uk: "Стипендія" },
    sponsor: "National Science Foundation",
  },
];

export const talksAndService: ServiceItem[] = [
  {
    date: { en: "Ongoing", uk: "Дотепер" },
    title: { en: "Faculty adviser, SHU Cybersecurity Club", uk: "Консультант студентського клубу кібербезпеки SHU" },
    context: { en: "Student research, competitions and peer tutoring", uk: "Студентські дослідження, змагання та взаємонавчання" },
    href: "https://www.sacredheart.edu/academics/colleges--schools/school-of-computing-and-engineering/cybersecurity--privacy-center/facilities--resources/",
  },
  {
    date: { en: "2026", uk: "2026" },
    title: { en: "Cybersecurity curriculum and program assessment", uk: "Навчальна програма та оцінювання якості освіти з кібербезпеки" },
    context: {
      en: "Prepared course descriptions and supporting evidence for ABET assessment. Piloted a comparison of coursework with CompTIA Security+ objectives",
      uk: "Підготував описи курсів і матеріали для оцінювання ABET. Провів пробне зіставлення завдань із цілями CompTIA Security+",
    },
  },
  {
    date: { en: "2021 – 2026", uk: "2021 – 2026" },
    title: { en: "Journal peer review", uk: "Рецензування наукових статей" },
    context: {
      en: "Information Processing & Management (2026), Internet of Things (2023) and ACM Journal of Data and Information Quality (2021–2022)",
      uk: "Information Processing & Management (2026), Internet of Things (2023) та ACM Journal of Data and Information Quality (2021–2022)",
    },
  },
  {
    date: { en: "March 2026", uk: "Березень 2026" },
    title: { en: "G.H.O.S.T. presenter and Security Testing session chair", uk: "Доповідач G.H.O.S.T. та голова секції Security Testing" },
    context: { en: "ICISSP 2026", uk: "ICISSP 2026" },
  },
  {
    date: { en: "January 2025", uk: "Січень 2025" },
    title: { en: "How AI Can Be Used to Enhance Your Cybersecurity", uk: "How AI Can Be Used to Enhance Your Cybersecurity" },
    context: { en: "BrightTALK webinar", uk: "Вебінар BrightTALK" },
    href: "https://www.sacredheart.edu/news-room/faculty--staff-in-the-news/",
  },
  {
    date: { en: "2024 – 2025", uk: "2024 – 2025" },
    title: { en: "Faculty Presidential Seminar participant", uk: "Учасник Президентського семінару для викладачів" },
    context: { en: "Sacred Heart University", uk: "Sacred Heart University" },
    href: "https://www.sacredheart.edu/offices--departments-directory/mission-and-culture/seminars-conversations--series/annual-presidential-seminars/faculty-presidential-seminar/",
  },
  {
    date: { en: "Ongoing", uk: "Постійно" },
    title: { en: "Artificial Intelligence Committee", uk: "Комітет зі штучного інтелекту" },
    context: {
      en: "Sacred Heart University, with curriculum and accreditation work",
      uk: "Sacred Heart University, а також робота над навчальними програмами й акредитацією",
    },
  },
  {
    date: { en: "2021 – 2024", uk: "2021 – 2024" },
    title: { en: "Public talks on cybersecurity and privacy", uk: "Публічні лекції про кібербезпеку та приватність" },
    context: { en: "Public libraries in the Hamden area, Connecticut", uk: "Публічні бібліотеки міста Гамден та околиць, Коннектикут" },
  },
  {
    date: { en: "March 2018", uk: "Березень 2018" },
    title: { en: "Data Quality and Security Evaluation Framework, with Leon Reznik", uk: "Data Quality and Security Evaluation Framework, разом із Леоном Резніком" },
    context: { en: "Trusted CI webinar", uk: "Вебінар Trusted CI" },
    href: "https://sciencegateways.org/networking-community/community-news/n/trusted-ci-webinar-mar-26th-data-quality-and-security-evaluation-framework",
  },
];

export const profileLinks: { label: string; href: string; legacy?: boolean }[] = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=NrrJOskAAAAJ&hl=en" },
  { label: "Sacred Heart faculty profile", href: "https://www.sacredheart.edu/phonebook/igor-khokhlov.php" },
  { label: "Pure research portal", href: "https://sacredheart.elsevierpure.com/en/persons/igor-khokhlov/" },
  { label: "GitHub", href: "https://github.com/i-xoxol" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/igor-khokhlov-19415852" },
  { label: "Earlier personal site", href: "https://sites.google.com/view/igor-khokhlov/index", legacy: true },
];

export const personal: Localized = {
  en: "Outside work I repair and build electronics, operate as a licensed GMRS radio user, bake pizza and cook over an open fire, and spend weekends hiking and camping around New England.",
  uk: "Поза роботою я ремонтую та збираю електроніку, маю ліцензію радіооператора GMRS, печу піцу й готую на відкритому вогні, а вихідні проводжу в походах і кемпінгах Нової Англії.",
};
