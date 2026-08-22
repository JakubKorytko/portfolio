export type Locale = "en" | "pl";

export type DescriptionPart = {
  text: string;
  accent?: boolean;
};

export type TimelineEventMessage = {
  date: string;
  title: string;
  image?: string;
  description: DescriptionPart[];
};

export type ProjectMessage = {
  id: string;
  name: string;
  description: string;
  image: string;
  url: string;
};

export type Messages = {
  aboutMe: string[];
  stats: {
    mergedPRs: string;
    totalCommits: string;
    commercialExperience: string;
    caffeineUnitsConsumed: string;
    daysInIndustry: string;
    daysAsDeveloper: string;
    daysNonDev: string;
  };
  projectsTitle: string;
  timeline: TimelineEventMessage[];
  projects: ProjectMessage[];
  language: {
    en: string;
    pl: string;
  };
};

export const messages: Record<Locale, Messages> = {
  en: {
    aboutMe: [
      "Hello! My name is **Jakub Korytko**, and I live in **Krakow, Poland**. I am a Software Engineer who specializes in **JavaScript** and **TypeScript**.",
      "I like dinosaurs, video games, and caffeine. Also programming sometimes. Scroll down if you are interested.",
    ],
    stats: {
      mergedPRs: "Open Source PR's merged",
      totalCommits: "Commits pushed",
      commercialExperience: "Commercial experience",
      caffeineUnitsConsumed: "Caffeine units consumed",
      daysInIndustry: "days in the industry",
      daysAsDeveloper: "days as a developer",
      daysNonDev: "days in non-dev IT roles",
    },
    projectsTitle: "Some of my awesome projects",
    language: {
      en: "English",
      pl: "Polish",
    },
    timeline: [
      {
        date: "Mar 2022",
        title: "LizardsGames",
        image: "/images/timeline/lizards.png",
        description: [
          { text: "I successfully led a team of ten individuals called " },
          { text: "LizardsGames", accent: true },
          {
            text: ". We completed a project under this name that reached 1,000 customers in March 2022. It later passed 10,000 people.",
          },
        ],
      },
      {
        date: "April 2022",
        title: "Graduation",
        image: "/images/timeline/zsl.png",
        description: [
          { text: "I graduated from " },
          {
            text: "Upper Secondary School of Communications",
            accent: true,
          },
          {
            text: " in Cracow as an IT specialist. I completed two internships there: one as a Unity Developer at ",
          },
          { text: "Kraków Miastem Startupów", accent: true },
          { text: " and the other as a Data Assistant at " },
          { text: "Alior Bank", accent: true },
          { text: "." },
        ],
      },
      {
        date: "Oct 2022",
        title: "University",
        image: "/images/timeline/pk.png",
        description: [
          {
            text: "I started studying part-time for a Bachelor of Engineering in Computer Science at the ",
          },
          { text: "Cracow University of Technology", accent: true },
          { text: "." },
        ],
      },
      {
        date: "Mar 2024",
        title: "BWI Group",
        image: "/images/timeline/bwi.jpg",
        description: [
          { text: "I began working at the " },
          { text: "BWI Group", accent: true },
          {
            text: " as an IT Assistant (Helpdesk). A few months later, I was promoted to SAP/EDI Technical Support Specialist.",
          },
        ],
      },
      {
        date: "Feb 2025",
        title: "Software Mansion",
        image: "/images/timeline/swm.png",
        description: [
          { text: "I got an internship at " },
          { text: "Software Mansion", accent: true },
          {
            text: " as a Software Engineer. A few months later, it turned into a full-time job.",
          },
        ],
      },
      {
        date: "Jun 2025",
        title: "Present",
        description: [
          { text: "Here we are now, I'm still working at " },
          { text: "SWM", accent: true },
          { text: ", and I love it! Scroll down to see my projects." },
        ],
      },
    ],
    projects: [
      {
        id: "pigletjs",
        name: "PigletJS",
        description:
          "A JavaScript framework that lets you build web apps without node modules or npm.",
        image: "/images/projects/pigletjs.png",
        url: "https://github.com/JakubKorytko/PigletJS",
      },
      {
        id: "ecocity",
        name: "EcoCity",
        description:
          "An app that allows residents to report environmental problems (e.g., wild dumps, lighting failures, smog) and track their status. Built using PigletJS.",
        image: "/images/projects/ecocity.png",
        url: "https://github.com/JakubKorytko",
      },
      {
        id: "lizardsgames",
        name: "LizardsGames",
        description:
          "A game-dev studio project that reached 1,000 customers and later passed 10,000 people.",
        image: "/images/projects/lizardsgames.png",
        url: "https://lizards.games/",
      },
    ],
  },
  pl: {
    aboutMe: [
      "Cześć! Nazywam się **Jakub Korytko** i mieszkam w **Krakowie**. Jestem inżynierem oprogramowania specjalizującym się w **JavaScript** i **TypeScript**.",
      "Lubię dinozaury, gry wideo i kofeinę. Czasem też programowanie. Przewiń w dół, jeśli jesteś zainteresowany.",
    ],
    stats: {
      mergedPRs: "Zmergowane PR-y Open Source",
      totalCommits: "Wypchnięte commity",
      commercialExperience: "Doświadczenie komercyjne",
      caffeineUnitsConsumed: "Spożyte jednostki kofeiny",
      daysInIndustry: "dni w branży",
      daysAsDeveloper: "dni jako developer",
      daysNonDev: "dni w rolach IT poza developmentem",
    },
    projectsTitle: "Kilka moich świetnych projektów",
    language: {
      en: "Angielski",
      pl: "Polski",
    },
    timeline: [
      {
        date: "mar 2022",
        title: "LizardsGames",
        image: "/images/timeline/lizards.png",
        description: [
          { text: "Skutecznie poprowadziłem zespół dziesięciu osób o nazwie " },
          { text: "LizardsGames", accent: true },
          {
            text: ". Zrealizowaliśmy projekt, który w marcu 2022 osiągnął 1000 klientów. Później przekroczył 10 000 osób.",
          },
        ],
      },
      {
        date: "kwi 2022",
        title: "Ukończenie szkoły",
        image: "/images/timeline/zsl.png",
        description: [
          { text: "Ukończyłem " },
          {
            text: "Technikum Łączności",
            accent: true,
          },
          {
            text: " w Krakowie jako technik informatyk. Odbyłem tam dwie praktyki: jako Unity Developer w ",
          },
          { text: "Kraków Miastem Startupów", accent: true },
          { text: " oraz jako Data Assistant w " },
          { text: "Alior Bank", accent: true },
          { text: "." },
        ],
      },
      {
        date: "paź 2022",
        title: "Studia",
        image: "/images/timeline/pk.png",
        description: [
          {
            text: "Rozpocząłem studia zaoczne na kierunku Informatyka (inżynier) na ",
          },
          { text: "Politechnice Krakowskiej", accent: true },
          { text: "." },
        ],
      },
      {
        date: "mar 2024",
        title: "BWI Group",
        image: "/images/timeline/bwi.jpg",
        description: [
          { text: "Zacząłem pracę w " },
          { text: "BWI Group", accent: true },
          {
            text: " jako IT Assistant (Helpdesk). Kilka miesięcy później awansowałem na stanowisko SAP/EDI Technical Support Specialist.",
          },
        ],
      },
      {
        date: "lut 2025",
        title: "Software Mansion",
        image: "/images/timeline/swm.png",
        description: [
          { text: "Dostałem staż w " },
          { text: "Software Mansion", accent: true },
          {
            text: " jako Software Engineer. Kilka miesięcy później przekształcił się w etat.",
          },
        ],
      },
      {
        date: "cze 2025",
        title: "Teraz",
        description: [
          { text: "I tak oto jesteśmy — nadal pracuję w " },
          { text: "SWM", accent: true },
          { text: " i to kocham! Przewiń w dół, żeby zobaczyć moje projekty." },
        ],
      },
    ],
    projects: [
      {
        id: "pigletjs",
        name: "PigletJS",
        description:
          "Framework JavaScript, który pozwala budować aplikacje webowe bez node_modules i npm.",
        image: "/images/projects/pigletjs.png",
        url: "https://github.com/JakubKorytko/PigletJS",
      },
      {
        id: "ecocity",
        name: "EcoCity",
        description:
          "Aplikacja, w której mieszkańcy mogą zgłaszać problemy środowiskowe (np. dzikie wysypiska, awarie oświetlenia, smog) i śledzić ich status. Zbudowana w PigletJS.",
        image: "/images/projects/ecocity.png",
        url: "https://github.com/JakubKorytko",
      },
      {
        id: "lizardsgames",
        name: "LizardsGames",
        description:
          "Projekt studia gamedev, który osiągnął 1000 klientów, a później przekroczył 10 000 osób.",
        image: "/images/projects/lizardsgames.png",
        url: "https://lizards.games/",
      },
    ],
  },
};
