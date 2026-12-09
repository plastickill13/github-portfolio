// Single source of truth for site content.
// Sourced from Joerock_Valleser_CV.docx; items marked "(site)" come from the
// previous version of this website and are not in the CV.

export const profile = {
  name: "Joerock Valleser",
  firstName: "Joerock",
  title: "Web Developer",
  currentRole: "Team Lead at Metawatt",
  // Supplied by Joerock; replaces the CV objective
  summary:
    "Web Developer who builds web applications with AI. I use AI coding agents to plan, build and test database-driven applications with Next.js, React, TypeScript and Supabase, and I review the work before it goes live. I also have hands-on experience with PHP, Java, C and MySQL, and with web scraping and automated data extraction using BeautifulSoup and Selenium. I enjoy working with teams to deliver high-quality, real-world projects.",
  email: "joevalleser@gmail.com",
  phone: "+63 922 432 1793",
  phoneHref: "tel:+639224321793",
  whatsappNumber: "639224321793",
  location: "Loon, Bohol, Philippines", // (site)
  languages: ["English", "Tagalog"], // (site)
  cvUrl: "/cv/CV.pdf",
  socials: {
    github: "https://github.com/plastickill13", // (site)
    linkedin: "https://www.linkedin.com/in/joerock-valleser-30b867273", // (site URL; CV lists LinkedIn)
  },
} as const

export type Experience = {
  role: string
  company: string
  period: string
  description: string
}

export const experience: Experience[] = [
  {
    role: "Team Lead",
    company: "Metawatt",
    period: "May 2026 – Present", // start month (site)
    description:
      "Lead web scraping team efforts. Manage project priorities and team accountability. Oversee development of efficient, scalable scraping solutions and data extraction pipelines.",
  },
  {
    role: "Accountability & Project Communications Head",
    company: "Metawatt",
    period: "Present",
    description:
      "Manage project communications and team accountability initiatives. Coordinate cross-functional communications and ensure project transparency.",
  },
  {
    role: "Junior Developer",
    company: "Metawatt",
    period: "Dec 2025 – Apr 2026 · 5 months", // months (site), duration (CV)
    description:
      "Developed web applications and data extraction tools. Collaborated with team members to implement scalable solutions.",
  },
  {
    role: "Intern",
    company: "Metawatt",
    period: "6 months",
    description:
      "Gained foundational experience in web development and data scraping. Assisted in building and testing web applications.",
  },
  {
    role: "Intern",
    company: "Ellect Pvt. Ltd.",
    period: "2 months",
    description: "Contributed to WordPress development projects and web solutions.",
  },
]

export const skills: { category: string; items: string[] }[] = [
  { category: "Programming Languages", items: ["PHP", "Java", "C", "Python"] },
  // TypeScript, React, Next.js and Tailwind CSS were added by Joerock; not in the CV
  {
    category: "Web Technologies",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "WordPress",
    ],
  },
  // Supabase was added by Joerock; not in the CV
  { category: "Database Management", items: ["MySQL", "SQLite", "Supabase"] },
  { category: "Web Scraping", items: ["Python", "BeautifulSoup", "Selenium"] },
  { category: "Automation Tools", items: ["Go High Level (GHL)"] },
  {
    category: "Tools & Platforms", // Orca.dev and later were added by Joerock; not in the CV
    items: [
      "Android Studio",
      "VS Code",
      "GitHub",
      "Zoho People",
      "Asana",
      "Zoom",
      "Discord",
      "Orca.dev",
      "Obsidian",
      "ClickUp",
      "Trello",
      "Circle",
    ],
  },
  // macOS was added by Joerock; not in the CV
  { category: "Operating Systems", items: ["Windows", "macOS"] },
]

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "Bohol Island State University",
  period: "2021 – 2026", // (site)
  coursework: [
    "Software Engineering",
    "Database Management Systems",
    "Web Development",
    "Algorithms",
    "Data Structures",
  ],
}

export const interests = [
  "Application Development",
  "Web Scraping",
  "Database Design & Optimization",
  "Agentic Systems",
  "Automations",
  "Artificial Intelligence",
]

// Projects are not listed in the CV. The LMS Consultancy entries were supplied by Joerock;
// the others come from the previous site.
export const projects: {
  name: string
  tag: string
  description: string
  stack?: string[]
  link?: string
  download?: string
}[] = [
  {
    name: "LMS Consultancy PH Website",
    tag: "Company Website · Team Project",
    description:
      'Public website I worked on for a leadership development, team building, corporate training, and events company in Manila. It has a guided "Get a Quote" request form, search engine work (page details, sitemap, and link previews), and visitor analytics. My part included the search engine work and production releases.',
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    link: "https://lmsconsultancy.net/",
  },
  {
    name: "LMS Consultancy Internal CRM",
    tag: "Internal Tool · Team Project",
    description:
      "Private staff system I worked on for handling quote requests and sales leads, with lead search and assignment, roles and permissions, an activity log, and a recycle bin for deleted entries. My part included automated checks and deployment, backup planning, and reviews.",
    stack: ["Next.js", "React", "TypeScript", "Supabase (PostgreSQL)", "DigitalOcean"],
  },
  {
    name: "ResQTech",
    tag: "Public Safety Platform",
    description:
      "Emergency response and public safety platform featuring AI-powered incident verification, GPS-driven dispatch, real-time location tracking, automated reporting, and coordinated emergency management.",
  },
  {
    name: "Electric Bill Meter Reader",
    tag: "Android App",
    description:
      "Mobile-first utility workflow app for fast meter reading capture, clean input handling, and offline local storage.",
    stack: ["Kotlin", "SQLite", "Android SDK"],
    download: "/projects/ElectricBillApp.zip",
  },
  {
    name: "Notes and Equation Solver",
    tag: "Android App",
    description:
      "Productivity app for organizing notes with built-in equation solving, clear interaction patterns, and responsive layouts.",
    stack: ["Java", "Android SDK"],
    download: "/projects/notesapp.zip",
  },
]
