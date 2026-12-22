// Single source of truth for personal details.
// Update a number here and it changes everywhere on the site.

export const profile = {
  name: "Md Owais Athar",
  shortName: "Owais",
  handle: "owii_codes",
  title: "Full Stack Developer",
  location: "Hyderabad, India",
  hometown: "Giridih, Jharkhand",
  yearsExperience: "3.5+",
  linkedinCommunity: "7.4K+",

  roles: [
    "Full Stack Developer",
    "MERN & Next.js Engineer",
    "AI / LLM Integrations",
    "React Native Developer",
    "Founder, Orhan Infotech Studio",
  ],

  tagline:
    "I build scalable web, mobile and AI-powered products end to end — from database schema to pixel-perfect UI.",

  currentRole: {
    title: "MERN Full Stack Developer",
    company: "Technocrats Horizons",
    since: "Jun 2025",
  },

  studio: {
    name: "Orhan Infotech Studio",
    url: "https://orhaninfotechstudio.lovable.app/",
    blurb:
      "My independent studio — websites, mobile apps, ERPs and custom software for businesses and startups.",
  },

  email: "owais.athar.8092@gmail.com",
  phone: "+91 85108 05467",
  phoneHref: "tel:+918510805467",
  whatsapp: "https://wa.me/918510805467",
  resume: "/Md-Owais-Athar-Resume.pdf",

  socials: {
    github: "https://github.com/owii-codes",
    githubWork: "https://github.com/mdowais-techno",
    linkedin: "https://www.linkedin.com/in/owii-codes/",
    youtube: "https://www.youtube.com/@owii_codes",
    instagram: "https://www.instagram.com/owii_codes",
    twitter: "https://twitter.com/owii_codes",
    naukri:
      "https://www.naukri.com/minis/profile-pid-690373ed5132510023ec5929",
  },

  github: {
    work: "mdowais-techno",
    personal: "owii-codes",
  },

  // EmailJS public credentials (safe to ship in the browser by design).
  emailjs: {
    serviceId: "service_f7bolye",
    templateId: "template_xmy0gs6",
    publicKey: "rN84Sn7s4PZHN3r8R",
  },
};

export const stats = [
  { value: profile.yearsExperience, label: "Years building production software" },
  { value: "20+", label: "Projects shipped across web & mobile" },
  { value: "10+", label: "Android & iOS apps delivered" },
  { value: profile.linkedinCommunity, label: "LinkedIn community" },
];

export const about = [
  `I'm ${profile.name}, a full stack developer from ${profile.hometown}, now based in ${profile.location}. I design and ship end-to-end products — backend architecture, REST APIs, databases, polished frontends and cross-platform mobile apps.`,
  "Lately my work centres on AI-powered products: LLM integrations, prompt engineering, chat assistants and automation workflows that remove manual effort for real businesses. I care about performance, security and code that the next developer can actually maintain.",
  "Beyond engineering, I run Orhan Infotech Studio, create tech content on YouTube and Naukri Creator Hub, and share the story of switching from mechanical engineering to software — building in public for a 7.4K+ LinkedIn community.",
];

export const certifications = [
  { name: "AI For Business Leaders", issuer: "Outskill" },
  { name: "Google Cloud – AI Edition", issuer: "Google Cloud Technical Series" },
  { name: "Introduction to Artificial Intelligence", issuer: "SkillUp / Simplilearn" },
  { name: "Concept Explainer Marathon", issuer: "Masai School" },
  { name: "Node Package Manager", issuer: "Masai School" },
  { name: "Industrial Safety for Engineers", issuer: "Tata Power" },
];
