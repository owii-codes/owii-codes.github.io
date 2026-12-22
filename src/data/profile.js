// Single source of truth for personal details.
// Update a number here and it changes everywhere on the site.
import { experienceYears } from "./experience.js";

export const profile = {
  name: "Md Owais Athar",
  shortName: "Owais",
  handle: "owii_codes",
  title: "Full Stack Developer",
  location: "Hyderabad, India",
  hometown: "Giridih, Jharkhand",
  yearsExperience: experienceYears.relevant, // software roles only (calculated)
  totalExperience: experienceYears.total, // all work (calculated)
  linkedinCommunity: "7.9K+",

  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Next.js & FastAPI Engineer",
    "AI / LLM Integrations",
    "React Native Developer",
    "MERN Developer",
    "Mobile Developer",
    "Tech Content Creator",
  ],

  tagline:
    "I build scalable web, mobile and AI-powered products end to end - from database schema to pixel-perfect UI.",

  currentRole: {
    title: "Software Engineer",
    company: "Path Saathi",
    companyFull: "Path Saathi (Ampersand Group)",
    url: "https://pathsaathi.com",
    since: "Aug 2026",
  },

  email: "owais.athar.8092@gmail.com",
  phone: "+91 85108 05467",
  phoneHref: "tel:+918510805467",
  whatsapp: "https://wa.me/918510805467",
  // One resume everywhere: the PDF is downloaded from the navbar, the same resume
  // as a web page opens in a new tab from the hero. Source: resume/resume.html
  resume: "/resume/Md-Owais-Athar-Resume.pdf",
  resumePage: "/resume/Md-Owais-Athar-Resume.html",

  socials: {
    github: "https://github.com/owii-codes",
    githubWork: "https://github.com/mdowais-techno",
    linkedin: "https://www.linkedin.com/in/owii-codes/",
    youtube: "https://www.youtube.com/@owii_codes",
    instagram: "https://www.instagram.com/owii_codes",
    facebook: "https://www.facebook.com/share/1FmFHhn661/",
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
  `I'm ${profile.name}, a Full Stack Developer from ${profile.hometown}, now based in ${profile.location}. I design and ship end-to-end products - backend architecture, REST APIs, databases, polished frontends and cross-platform mobile apps.`,
  "Lately my work centres on AI-powered products: LLM integrations, prompt engineering, chat assistants and automation workflows that remove manual effort for real businesses. I care about performance, security and code that the next developer can actually maintain.",
  `Beyond engineering, I create tech content on YouTube, Instagram and Naukri Creator Hub, building in public for a ${profile.linkedinCommunity} LinkedIn community.`,
];

export const certifications = [
  { name: "AI For Business Leaders", issuer: "Outskill" },
  { name: "Google Cloud - AI Edition", issuer: "Google Cloud Technical Series" },
  { name: "Introduction to Artificial Intelligence", issuer: "SkillUp / Simplilearn" },
  { name: "Concept Explainer Marathon", issuer: "Masai School" },
  { name: "Node Package Manager", issuer: "Masai School" },
  { name: "Industrial Safety for Engineers", issuer: "Tata Power" },
];
