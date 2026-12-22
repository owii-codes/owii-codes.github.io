// Tech content: YouTube Shorts, Instagram Reels and Naukri Creator Hub articles.
// Add an item to a list below and it appears on the site.

export const channels = {
  youtube: "https://www.youtube.com/@owii_codes",
  instagram: "https://www.instagram.com/owii_codes",
  naukri: "https://www.naukri.com/minis/profile-pid-690373ed5132510023ec5929",
};

// YouTube Shorts play inside the page (embedded plays count as YouTube views).
// Thumbnail: public/shorts/<id>.webp
export const shorts = [
  { id: "UvQ7lsPfkoo", title: "Do You Know? Day 07 — DevOps" },
  { id: "MxzPzpRLSmQ", title: "Do You Know? Day 06 — React Native" },
  { id: "wkLaTQKDTcE", title: "Do You Know? Day 01 — React & MERN" },
  { id: "DOaDCUDm5E4", title: "STAR Technique Series" },
];

// Instagram Reels: a short silent preview loops on the page and a click opens
// the reel on Instagram, so views and follows land on your profile.
// Preview clip + poster: public/reels/<slug>.mp4 / .webp
export const reels = [
  {
    slug: "ai-agents-married",
    title: "AI agents got married",
    url: "https://www.instagram.com/reel/DhN_TTis2dK/",
  },
  {
    slug: "ai-cyber-security",
    title: "AI & cyber security — encryption ka future",
    url: "https://www.instagram.com/reel/Dg9Vf5toUNV/",
  },
  {
    slug: "interview-database",
    title: "Interview: kaunsa database use karoge?",
    url: "https://www.instagram.com/reel/DhNEvgtONO4/",
  },
  {
    slug: "click-login",
    title: "What happens when you click Login?",
    url: "https://www.instagram.com/reel/De9O8VphTk-/",
  },
];

const REF = "?utm_source=creator_referral_program&utm_content=share_md-owais-athar";
const naukri = (slug) => `https://www.naukri.com/minis/${slug}${REF}`;

export const articles = [
  {
    title: "The 2027 Personal Career Audit: 4 Metrics to Track Every Quarter",
    excerpt:
      "A 30-minute audit at the end of every quarter keeps your skills, visibility and financial buffer on track — before an appraisal or restructuring forces the question.",
    tag: "Career",
    url: naukri("article-the-2027-personal-career-audit-4-metrics-to-track-every-quarter-aid-7729f76b-e6a4-43ff-b04a-8a7040c40399"),
  },
  {
    title: "Async Communication: The Unspoken Skill That Wins Global Remote & GCC Roles",
    excerpt:
      "When your team spans Hyderabad, London and San Francisco, engineers who communicate clearly in writing get rewarded — and keep their focus time.",
    tag: "Remote work",
    url: naukri("article-async-communication-the-unspoken-skill-that-wins-global-remote-gcc-roles-aid-af822e6b-8996-4273-be85-224400e83083"),
  },
  {
    title: "Why Side-Project Consistency Beats Marathon Weekend Hackathons for Freshers",
    excerpt:
      "Recruiters browsing GitHub value steady weekly commits and iterative progress over one sleepless weekend of buggy code.",
    tag: "Freshers",
    url: naukri("article-why-side-project-consistency-beats-marathon-weekend-hackathons-for-freshers-aid-dfeacb9b-c5ce-435e-a1c6-1942548d4741"),
  },
  {
    title: "Zero-Downtime Database Migrations: The Expand-and-Contract Pattern Explained",
    excerpt:
      "Renaming a column in production can take down a live app instantly. The expand-and-contract pattern shows you've run real systems.",
    tag: "Backend",
    url: naukri("article-zero-downtime-database-migrations-the-expand-and-contract-pattern-explained-aid-d02945e3-90c5-4420-8eba-0b25eeabf853"),
  },
  {
    title: "How to Handle “Walk Me Through a Production Outage” in Big MNC Loops",
    excerpt:
      "Almost every senior interview asks when production broke. Calm, blameless narration wins; blaming teammates or claiming heroics fails.",
    tag: "Interviews",
    url: naukri("article-how-to-handle-walk-me-through-a-production-outage-in-big-mnc-loops-aid-949dd7a2-cbc2-46e7-baef-ed7de97d9aae"),
  },
  {
    title: "API Rate Limiting, Idempotency & Webhooks: The Fintech Trio Every Dev Needs",
    excerpt:
      "Moving money or updating external systems safely needs three non-negotiable backend patterns — the ones interviewers use to separate demos from production code.",
    tag: "System design",
    url: naukri("article-api-rate-limiting-idempotency-webhooks-the-fintech-trio-every-dev-needs-aid-fed8967a-0482-48f3-bd59-01737a027652"),
  },
];
