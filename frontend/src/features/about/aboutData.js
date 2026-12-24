/* =================================
   HOME HERO DATA
================================= */

export const heroData = {
  greeting: "HELLO, I'M",
  firstName: "Mohammed",
  lastName: "Aasif",
  role: "Full Stack Developer",

  description:
    "I build practical web applications using React, Java and Spring Boot, turning ideas into reliable digital solutions. Passionate about backend development, problem-solving and creating user-focused experiences.",

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/aasif-developer",
      external: true,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-aasif-dev",
      external: true,
    },
    {
      name: "Email",
      url: "mailto:aasifmmd12345@gmail.com",
      external: false,
    },
  ],
};

/* =================================
   QUICK HIGHLIGHTS (8 CARDS)
================================= */

export const highlights = [
  {
    value: "220+",
    label: "Event Registrations",
    detail: "EXAGENT AI 2026",
  },
  {
    value: "2×",
    label: "Hackathon Finalist",
    detail: "DEVHOUSE 25 · NEXUS 2026",
  },
  {
    value: "10+",
    label: "Hackathons",
    detail: "Participation",
  },
  {
    value: "3×",
    label: "SIH Qualifier",
    detail: "Internal Round · 2024–2026",
  },
  {
    value: "CSE",
    label: "Department Topper",
    detail: "8.9 CGPA · CAHCET",
  },
  {
    value: "2",
    label: "Tech Internships",
    detail: "Azero Tech · TechnoHacks",
  },
  {
    value: "50+",
    label: "Events Organized",
    detail: "Workshops and college events",
  },
  {
    value: "1,500+",
    label: "Event Audience",
    detail: "Handled across events",
  },
];

/* =================================
   LANYARD CONFIGURATION
   Pure black card, plain champagne-gold strap
   that hangs from the navbar, gold clasp and ring.
   The tag sways left and right and turns over
   by itself to show the second photo.
================================= */

export const lanyardData = {
  frontImage: "/frontpic.png",
  backImage: "/backpic.png",

  // strapImage removed: it carried the ChatGPT symbol.
  // With no image, the strap is one uniform gold color.

  imageFit: "cover",
  cardColor: "#000000",
  blackPoint: 0.2,
  orientation: "portrait",
  finish: "glossy",
  cornerRadius: 0.3,
  size: 0.7,
  anchor: "center",
  strapLength: 0.5,
  strapColor: "#000000",
  strapWidth: 0.65,
  metal: "gold",

  gravity: 0.5,
  damping: 0.3,
  elasticity: 0.5,
  breeze: 0.7,

  // Automatic movement
  sway: 0.8,
  flipEvery: 4,

  // Drawing area: the whole hero section (these are only upper limits,
  // the hero edges decide), so the strap reaches the navbar and the
  // tag stays visible wherever it is dragged
  boundsSelector: ".hero",
  reachX: 4000,
  reachDown: 4000,

  interactive: true,
  intro: true,
};

/* =================================
   ABOUT PAGE CONTENT
================================= */

export const aboutData = {
  hero: {
    eyebrow: "GET TO KNOW ME",
    title: "About",
    highlight: "Me",
    subtitle:
      "My background, learning journey, and the experiences that shape the way I think, learn and build.",
  },

  journey: {
    eyebrow: "MY INTRODUCTION",
    title: "A little about my journey.",

    paragraphs: [
      "I'm Mohammed Aasif, a Computer Science and Engineering student at CAHCET with a passion for technology and software development.",

      "My interest in development comes from curiosity about how applications work and how technology can solve practical problems. I enjoy exploring ideas and turning them into useful digital solutions.",

      "Through hands-on learning and collaboration, I've developed a mindset centered on continuous improvement, problem-solving and building software with purpose.",
    ],
  },
  education: {
    eyebrow: "ACADEMIC BACKGROUND",
    title: "Where my journey began.",

    qualifications: [
      {
        level: "UNDERGRADUATE",
        period: "2023 — 2027",
        degree: "B.E. Computer Science & Engineering",
        institution:
          "C. Abdul Hakeem College of Engineering & Technology (CAHCET)",
        result: "8.9 CGPA",
        recognition: "Department Topper — CSE",
      },
      {
        level: "HIGHER SECONDARY",
        period: "HSC",
        degree: "Computer Science",
        institution:
          "K.H. Matriculation Boys Higher Secondary School",
        result: "91.2%",
        recognition: "547 / 600 Marks",
      },
    ],
  },
  beyond: {
    eyebrow: "BEYOND THE CODE",
    title: "What defines my approach.",
    items: [
      {
        title: "Continuous Learning",
        description:
          "Always curious to explore new technologies, strengthen my fundamentals and keep improving.",
      },
      {
        title: "Problem Solving",
        description:
          "I enjoy breaking down complex challenges and finding practical, effective solutions.",
      },
      {
        title: "Collaboration",
        description:
          "I value teamwork, exchanging ideas and learning from different perspectives.",
      },
    ],
  },
  lookingAhead: {
    eyebrow: "THE ROAD AHEAD",
    title: "Always learning. Always building.",
    description:
      "My goal is to grow as a Full Stack Developer, strengthen my backend engineering skills and contribute to building reliable software that makes a meaningful difference.",
  },
  cta: {
    eyebrow: "NEXT SECTION",
    title: "Want to see my stack in action?",
    description:
      "Explore my skills across React, Java, Spring Boot, SQL, and the tools I use to ship.",
    buttonText: "Explore My Skills",
  },
};