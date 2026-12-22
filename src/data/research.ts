import type { Localized } from "./types";

export type ResearchStatus = "accepted" | "published" | "ongoing" | "in-progress";

export interface ResearchTheme {
  id: string;
  title: Localized;
  summary: Localized;
  question: Localized;
  method: Localized;
  output: Localized;
  status: ResearchStatus;
  statusNote: Localized;
  /** Publication ids from publications.ts. */
  publications: string[];
  links?: { label: Localized; href: string }[];
}

export const researchThemes: ResearchTheme[] = [
  {
    id: "ai-security",
    title: { en: "AI for cybersecurity", uk: "ШІ для кібербезпеки" },
    summary: {
      en: "I use machine learning to extract details from vulnerability reports and study how reliable these models are.",
      uk: "Я застосовую машинне навчання для аналізу звітів про вразливості й перевіряю надійність моделей.",
    },
    question: {
      en: "How accurately can a model identify affected software in a vulnerability report, and what happens when the input data deteriorates?",
      uk: "Наскільки точно модель може визначити уражене ПЗ зі звіту про вразливість і що відбувається, коли якість даних погіршується?",
    },
    method: {
      en: "We combined neural networks with expert rules to identify software names, then compared the results with records prepared by human analysts.",
      uk: "Ми поєднали нейронні мережі з експертними правилами для визначення назв програм, а потім порівняли результати із записами, які підготували аналітики.",
    },
    output: {
      en: "We published the evaluation in IEEE Transactions on Software Engineering. My related work examines how poor data quality affects machine learning and how to protect AI systems.",
      uk: "Результати оцінювання ми опублікували в IEEE Transactions on Software Engineering. У суміжних роботах я досліджую вплив низької якості даних на машинне навчання та способи захисту систем ШІ.",
    },
    status: "ongoing",
    statusNote: { en: "Ongoing", uk: "Триває" },
    publications: ["tse-2023", "stc-2022", "arxiv-2022", "ijcnn-2022"],
  },
  {
    id: "metadata-privacy",
    title: { en: "Messaging privacy", uk: "Приватність повідомлень" },
    summary: {
      en: "I model how decoy messages can make it harder to identify who received an encrypted message.",
      uk: "Я моделюю, як хибні повідомлення допомагають приховати отримувача зашифрованого повідомлення.",
    },
    question: {
      en: "How well can decoy traffic keep an observer of the network from learning who a message was for, and what does that cost in bandwidth and incentives?",
      uk: "Наскільки добре маскувальний трафік заважає спостерігачеві мережі дізнатися, кому адресоване повідомлення, і скільки це коштує в пропускній здатності та стимулах?",
    },
    method: {
      en: "We varied the number of routes and hops in simulations and measured the uncertainty about the recipient, the extra traffic and the cost of relaying messages.",
      uk: "У симуляціях ми змінювали розгалуження та кількість переходів, вимірювали невизначеність щодо адресата, обсяг зайвого трафіку та вартість пересилання.",
    },
    output: {
      en: "The ICISSP 2026 paper reports the trade-off between privacy and network traffic. The public code includes simulation results and model estimates of latency.",
      uk: "У статті ICISSP 2026 ми описали залежність між приватністю та обсягом трафіку. Відкритий репозиторій містить код, результати симуляцій та модельні оцінки затримки.",
    },
    status: "published",
    statusNote: { en: "Published 2026", uk: "Опубліковано 2026" },
    publications: ["ghost-icissp-2026"],
    links: [
      {
        label: { en: "Simulation code and data", uk: "Код і дані симуляцій" },
        href: "https://github.com/i-xoxol/GHOST-paper-data",
      },
    ],
  },
  {
    id: "data-quality",
    title: { en: "IoT and data quality", uk: "IoT та якість даних" },
    summary: {
      en: "I study how to choose sensors by weighing the quality of their readings alongside the security of each device.",
      uk: "Я досліджую, як обирати сенсори, враховуючи точність вимірювань і безпеку кожного пристрою.",
    },
    question: {
      en: "When a system selects or combines sensor data, how should accuracy, reliability and the security of each source be weighed against each other?",
      uk: "Як системі, що обирає або поєднує дані сенсорів, зважувати точність, надійність і безпеку кожного джерела?",
    },
    method: {
      en: "Integral evaluation frameworks for smartphones, a knowledge base and knowledge graph of mobile sensors, genetic algorithms for sensor selection, and adaptive data fusion.",
      uk: "Інтегральні методики оцінювання для смартфонів, база знань і граф знань мобільних сенсорів, генетичні алгоритми для вибору сенсорів та адаптивне злиття даних.",
    },
    output: {
      en: "Journal articles in ACM JDIQ (2024), IEEE Systems Journal (2021) and IEEE Sensors Letters (2020), the doctoral dissertation, and a series of IEEE Sensors and WF-IoT papers.",
      uk: "Статті в ACM JDIQ (2024), IEEE Systems Journal (2021) та IEEE Sensors Letters (2020), докторська дисертація та низка статей на IEEE Sensors і WF-IoT.",
    },
    status: "published",
    statusNote: { en: "Published 2017–2024", uk: "Опубліковано 2017–2024" },
    publications: ["jdiq-2024", "sysj-2021", "sensl-2020", "wfiot-2020-kg", "sensors-2022-fusion", "sensors-2019"],
  },
  {
    id: "android-security",
    title: { en: "Mobile security", uk: "Мобільна безпека" },
    summary: {
      en: "I look for signs that Android apps are working together to bypass the limits of their individual permissions.",
      uk: "Я шукаю ознаки того, що застосунки Android діють спільно, щоб обійти обмеження своїх дозволів.",
    },
    question: {
      en: "Can coordinated behavior between apps be recognized from what the operating system observes while they run?",
      uk: "Чи можна розпізнати скоординовану поведінку застосунків за тим, що спостерігає операційна система під час їхньої роботи?",
    },
    method: {
      en: "Monitoring and processing of system signals, anomaly detection with machine learning, recurrent neural networks, and D.I.F.E.N.S.E., a distributed framework for Android security evaluation.",
      uk: "Моніторинг і обробка системних сигналів, виявлення аномалій методами машинного навчання, рекурентні нейронні мережі та D.I.F.E.N.S.E., розподілений фреймворк для оцінювання безпеки Android.",
    },
    output: {
      en: "Conference papers at IJCNN, ICMLA, the IEEE DASC/CyberSciTech congress and FRUCT, among others.",
      uk: "Конференційні статті на IJCNN, ICMLA, конгресі IEEE DASC/CyberSciTech, FRUCT та інших.",
    },
    status: "published",
    statusNote: { en: "Published 2017–2020", uk: "Опубліковано 2017–2020" },
    publications: ["ijcnn-2020", "icmla-2019-collusion", "wnyispw-2019", "asia-2019", "dasc-2017"],
  },
  {
    id: "bec",
    title: { en: "Email fraud detection", uk: "Шахрайство в пошті" },
    summary: {
      en: "Can an email warning explain what looks suspicious well enough for someone to decide how to respond?",
      uk: "Чи допомагає пояснення підозрілих ознак листа вирішити, як на нього реагувати?",
    },
    question: {
      en: "Can a detector catch business email compromise and also explain its reasoning well enough for a person to decide what to do with the alert?",
      uk: "Чи може детектор виявляти компрометацію ділової пошти й водночас пояснювати своє рішення достатньо добре, щоб людина могла вирішити, що робити зі сповіщенням?",
    },
    method: {
      en: "A hybrid of natural language processing, machine learning and rules, with explainable AI techniques.",
      uk: "Поєднання обробки природної мови, машинного навчання та правил із методами пояснюваного ШІ.",
    },
    output: {
      en: "Manuscript in preparation.",
      uk: "Готую рукопис.",
    },
    status: "in-progress",
    statusNote: { en: "Work in progress", uk: "Робота триває" },
    publications: [],
  },
  {
    id: "education",
    title: { en: "Cybersecurity education", uk: "Освіта з кібербезпеки" },
    summary: {
      en: "I compare what students say they learn in cybersecurity labs with and without AI assistance.",
      uk: "Я порівнюю, як студенти оцінюють власне навчання під час лабораторних робіт із ШІ та без нього.",
    },
    question: {
      en: "When AI helps students complete a lab, which parts of the work do they feel they understand better?",
      uk: "Коли ШІ допомагає виконати завдання, які етапи роботи, на думку студентів, стають їм зрозумілішими?",
    },
    method: {
      en: "I compared reflections from students who completed both types of lab in different orders.",
      uk: "Я порівняв відгуки студентів, які виконали обидва види лабораторних робіт у різній послідовності.",
    },
    output: {
      en: "In 30 of 41 reflections, students said they learned more in the traditional lab. This measures students’ perceptions. The exam followed both labs, so it cannot isolate the impact of either one.",
      uk: "У 30 із 41 відгуку студенти вважали, що більше навчилися під час традиційної роботи. Це їхня власна оцінка. Іспит відбувся після обох робіт, тому визначити окремий вплив кожної неможливо.",
    },
    status: "accepted",
    statusNote: { en: "Accepted · CSCI 2026", uk: "Прийнято · CSCI 2026" },
    publications: ["csci-education-2026"],
  },
];
