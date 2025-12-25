type TimelineEvent = {
  date: string;
  title: string;
  description: string;
};

const events: TimelineEvent[] = [
  {
    date: "Mar 2022",
    title: "LizardsGames",
    description:
      "I successfully led a team of ten individuals called LizardsGames. We completed a project under this name that reached 1,000 customers in March 2022. It later passed 10,000 people.",
  },
  {
    date: "Apr 2022",
    title: "Graduation",
    description:
      "I graduated from Upper Secondary School of Communications in Cracow as an IT specialist. I completed two internships: one as a Unity Developer at Kraków Miastem Startupów and another as a Data Assistant at Alior Bank.",
  },
  {
    date: "Oct 2022",
    title: "University",
    description:
      "I started studying part-time for a Bachelor of Engineering in Computer Science at the Cracow University of Technology.",
  },
  {
    date: "Mar 2024",
    title: "BWI Group",
    description:
      "I began working at the BWI Group as an IT Assistant (Helpdesk). A few months later, I was promoted to SAP/EDI Technical Support Specialist.",
  },
  {
    date: "Feb 2025",
    title: "Software Mansion",
    description:
      "I got an internship at Software Mansion as a Software Engineer. A few months later, it turned into a full-time job.",
  },
  {
    date: "Jun 2025",
    title: "Present",
    description:
      "Here we are now, I'm still working at SWM, and I love it! Scroll down to see my projects.",
  },
];

export default events;