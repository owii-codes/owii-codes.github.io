// Project catalogue.
//
// category: "work"     -> Professional work (featured)
//           "personal" -> Personal products
//           "earlier"  -> Masai School bootcamp builds (collapsed by default)
//
// status:   "live" | "private" | "soon"
// hidden:   true keeps a project in this file but off the site
// metrics:  [value, label] pairs shown as tiles — use real, verifiable numbers.
//           metricsNote says where live figures came from.
// image:    screenshot path (put files in public/projects/) or URL.
//           Leave it out to show a styled placeholder with `initials`.

const GH = "https://github.com/owii-codes";
const PS = "Path Saathi";

const allProjects = [
  // ─── Professional work ───────────────────────────────────────────────────
  // Path Saathi (Ampersand Group) — current role, Aug 2026 onwards
  {
    category: "work",
    title: "PathSaathi",
    subtitle: "The operating system for skilling in India",
    description:
      "Government-backed platform connecting online courses, Skill Development Centres, job placements and a learner's Skill Passport. Next.js frontend, async FastAPI backend, containerised on AWS EKS.",
    metrics: [["8,370", "students supported"], ["75", "hiring partners"], ["62", "job-ready courses"]],
    metricsNote: "Live on pathsaathi.com · Dec 2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "Docker", "AWS EKS"],
    image: "/projects/pathsaathi.webp",
    live: "https://pathsaathi.com",
    status: "live",
    org: PS,
  },
  {
    category: "work",
    title: "MIDC & MSBTE ERP",
    subtitle: "Government ERP",
    description:
      "ERP for the Maharashtra State Skill Development Society (MSSDS), serving MIDC and MSBTE. Tracks enrolments, attendance and admissions, with live dashboards and leaderboards per centre.",
    metrics: [["5", "skill centres"], ["10+", "ERP modules"], ["3", "live dashboards"]],
    stack: ["Next.js 15", "React 19", "TanStack Query", "Zustand", "FastAPI", "PostgreSQL", "AWS EKS"],
    image: "/projects/midc-erp.webp", // user name and figures are masked
    live: "https://midcerp.pathsaathi.com/",
    status: "live",
    org: PS,
  },
  {
    category: "work",
    title: "Job Drive",
    subtitle: "Hiring drive management",
    description:
      "Free job search and walk-in hiring drives across Maharashtra, with verified candidates and employers. Search by role, employer or city, and each candidate's training record travels with every application.",
    metrics: [["336", "companies hiring"], ["5", "upcoming drives"], ["100%", "employers verified"]],
    metricsNote: "Live on jobs.pathsaathi.com · Dec 2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "Docker"],
    image: "/projects/pathsaathi-jobs.webp",
    live: "https://jobs.pathsaathi.com/",
    status: "live",
    org: PS,
  },
  {
    category: "work",
    title: "JobPortal",
    subtitle: "Recruitment platform",
    description:
      "Job portal in the Path Saathi ecosystem, with separate candidate and recruiter workflows — profiles, job postings and applications — built on the same Next.js and FastAPI stack as the main platform.",
    metrics: [["2", "user roles"], ["3", "core workflows"], ["1", "shared Path Saathi stack"]],
    stack: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "Docker"],
    image: "/projects/pathsaathi-jobs.webp",
    status: "soon",
    org: PS,
  },
  {
    category: "work",
    title: "AI Skill Passport",
    subtitle: "AI voice interview platform",
    description:
      "AI voice interviewer for Path Saathi's Skill Passport. An AI host asks each question aloud, candidates answer on camera against a timer, and speech is transcribed live, with OpenAI powering the interviewer.",
    metrics: [["Voice", "AI interviewer"], ["Live", "speech-to-text"], ["Timed", "answers on camera"]],
    stack: ["Next.js", "TypeScript", "Tailwind", "Drizzle", "PostgreSQL", "OpenAI", "AWS S3"],
    image: "/projects/ai-skill-passport.webp", // webcam tile cropped out
    live: "https://ai-interview.pathsaathi.com/",
    status: "live",
    org: PS,
  },
  {
    category: "work",
    title: "Learning Management System",
    subtitle: "Path Saathi LMS",
    description:
      "Learner dashboard for Path Saathi's courses, with NSQF-aligned courses, tests and certificates in one place. Tracks learning streaks, time invested and completion, behind the same single PathSaathi login.",
    metrics: [["4", "learner modules"], ["NSQF", "aligned courses"], ["1", "login across Path Saathi"]],
    stack: ["Next.js", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "Docker", "AWS EKS"],
    image: "/projects/pathsaathi-lms.webp",
    live: "https://lms.pathsaathi.com/",
    status: "live",
    org: PS,
  },

  // Technocrats Horizons — Jun 2025 to Jul 2026
  {
    category: "work",
    title: "ThreeView AI",
    subtitle: "3D product visualization & e-commerce SaaS",
    description:
      "SaaS that lets stores create and publish interactive 3D product experiences. Shopify/WooCommerce sync, AI 2D-to-3D generation via Tripo AI, subscriptions and payments.",
    metrics: [["70%", "faster product setup"], ["60%", "faster 3D content"], ["50%", "less manual ops"]],
    stack: ["React", "TypeScript", "Node.js", "Express", "Supabase", "AWS", "LLMs"],
    image: "/projects/threeview.webp",
    live: "https://threeview.ai",
    status: "live",
    org: "Technocrats Horizons",
  },
  {
    category: "work",
    title: "Team Hub",
    subtitle: "AI-powered learning management system",
    description:
      "LMS with course management, assessments, certification and progress tracking — plus LLM-driven recommendations, chatbot assistance and content automation.",
    metrics: [["50%", "less manual content work"], ["40%", "faster API responses"], ["35%", "higher engagement"]],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "AWS", "LLMs"],
    // Live URL is showing a maintenance page (Dec 2026). When it is back, restore:
    //   live: "https://new-teamhub.technocratshorizons.com/",  status: "live",
    initials: "TH",
    status: "private",
    org: "Technocrats Horizons",
  },
  {
    category: "work",
    title: "Nippon Ply",
    subtitle: "Multi-vendor e-commerce platform",
    description:
      "Vendor onboarding, catalogue management for 10,000+ products, secure checkout and settlements, with Razorpay refunds, Shiprocket fulfilment and Email/SMS/WhatsApp notifications.",
    metrics: [["10K+", "product records"], ["40%", "better fulfilment"], ["30%", "fewer payment issues"]],
    stack: ["React", "TypeScript", "Tailwind", "Node.js", "MongoDB", "Razorpay", "Shiprocket"],
    initials: "NP",
    status: "private",
    org: "Technocrats Horizons",
  },

  // ─── Personal products ──────────────────────────────────────────────────
  {
    category: "personal",
    title: "Infographic AI Studio",
    subtitle: "AI infographic generator",
    description:
      "Upload references, describe what you need and generate premium, downloadable infographics with AI — bring your own OpenAI, Gemini or Claude key.",
    metrics: [["3", "AI providers"], ["BYOK", "bring your own key"]],
    stack: ["React", "TypeScript", "Tailwind", "OpenAI", "Gemini", "Claude"],
    image: "/projects/infographic-studio.webp",
    live: "https://infographic-studio-app.lovable.app",
    status: "live",
  },
  {
    category: "personal",
    title: "LinkLens Insight Hub",
    subtitle: "URL shortener with analytics",
    description:
      "Premium URL shortener with deep, real-time click analytics. Collision-safe short links, JWT-secured accounts, and a per-link dashboard with 14-day click trend charts.",
    metrics: [["7-char", "collision-safe slugs"], ["14-day", "click trend charts"]],
    stack: ["React", "TypeScript", "Vite", "Express", "PostgreSQL", "JWT", "Tailwind"],
    image: "https://github.com/user-attachments/assets/c311b7cb-1808-4589-98ce-38d7646e326b",
    live: "https://linklens-insight-hub.lovable.app/",
    code: `${GH}/linklens-pro`,
    status: "live",
  },
  {
    category: "personal",
    title: "Premium Website",
    subtitle: "Transportation & logistics platform",
    description:
      "Bilingual English/Arabic site for a logistics company. Layouts flip between RTL and LTR with the language, plus dark/light themes and a responsive design.",
    metrics: [["EN·AR", "bilingual"], ["RTL/LTR", "auto layout"], ["2", "themes"]],
    stack: ["React", "TypeScript", "Vite", "Node.js", "Tailwind"],
    image: "https://github.com/user-attachments/assets/34946027-8ef8-442d-9c5e-75fb45b1d5d4",
    live: "https://premium-webdesign.lovable.app",
    code: `${GH}/premium-webdesign`,
    status: "live",
  },
  {
    category: "personal",
    title: "Wood Cabinet Factory",
    subtitle: "Catalogue site with admin dashboard",
    description:
      "Full stack catalogue site for a cabinet maker. Products and categories are managed with full CRUD from an admin dashboard, and customer sketches turn into a plan within 24 hours.",
    metrics: [["54", "products"], ["4", "categories"], ["24 h", "sketch-to-plan"]],
    stack: ["React", "TypeScript", "Vite", "Express", "PostgreSQL", "Tailwind"],
    image: "https://github.com/user-attachments/assets/808ee863-0dcc-49ec-a6cb-d536a10be919",
    live: "https://wood-cabinet-factory.lovable.app/",
    code: `${GH}/ember-catalog`,
    status: "live",
  },
  {
    category: "personal",
    title: "Multi URL Request Tester",
    subtitle: "Endpoint monitoring & response testing",
    description:
      "Monitoring suite that fires repeated requests at many URLs on per-target intervals, routed through a server proxy to get past CORS. Live KPIs, a filterable request console and CSV/JSON log export.",
    metrics: [["6", "live KPIs"], ["5", "target filters"], ["CSV/JSON", "log export"]],
    stack: ["React", "TypeScript", "Tailwind", "Node.js", "REST", "Google AI Studio"],
    image: "/projects/multi-url-tester.webp",
    live: "https://multi-url-request-tester.ai.studio",
    status: "live",
  },
  {
    category: "personal",
    title: "Offline Billing Pro",
    subtitle: "Offline-first desktop billing",
    description:
      "High-performance desktop billing app calibrated for preprinted wholesale ledgers and thermal rolls. Data lives in a local SQLite database, so it keeps working with no internet.",
    metrics: [["100%", "offline"], ["2", "print formats"]],
    stack: ["React", "TypeScript", "Vite", "SQLite", "Node.js", "Tailwind"],
    image: "https://i.ibb.co/kg9txd6j/615846456-73b52ea5-ff75-470a-bd7a-f3c704e83bb9.png",
    status: "private",
  },
  {
    category: "personal",
    title: "Masterpiece Catering",
    subtitle: "Business website · Giridih",
    description:
      "Premium site for a wedding and event caterer in Giridih — services for six event types, a gallery, testimonials and a six-step booking journey ending in a one-tap call or WhatsApp. SEO-ready.",
    metrics: [["6", "event types"], ["6-step", "booking journey"], ["1-tap", "call & WhatsApp"]],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "Responsive", "SEO"],
    image: "/projects/masterpiece-catering.webp",
    live: "https://masterpiececatering.lovable.app",
    status: "live",
  },
  {
    category: "personal",
    title: "Beauty Telecom",
    subtitle: "Business website · Madhupur",
    description:
      "Site for a mobile shop and authorised Vivo dealer in Madhupur — brands, repairs, accessories and EMI offers from four finance partners, with one-tap call and WhatsApp. SEO-ready and fully responsive.",
    metrics: [["4", "EMI partners"], ["1-tap", "call & WhatsApp"]],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "Responsive", "SEO"],
    image: "/projects/beauty-telecom.webp",
    live: "https://beautytelecom.lovable.app",
    status: "live",
  },
  {
    category: "personal",
    title: "Mini Tube",
    subtitle: "Mobile-first video app",
    description:
      "Mobile-first YouTube-style app with a trending feed, category filters and search, powered by the YouTube Data API. Built mobile-first, so it feels like a native app on any phone.",
    metrics: [["9", "category filters"], ["v3", "YouTube Data API"]],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "YouTube API"],
    // Live site currently shows "Couldn't load videos … API quota" (Dec 2026).
    // Add a screenshot to public/projects/ once the API key is working again.
    initials: "MT",
    live: "https://owii-tube.lovable.app",
    status: "live",
  },

  // ─── Masai School bootcamp (2022) ────────────────────────────────
  {
    category: "earlier",
    title: "foundit (Monster)",
    description: "Full stack MERN job platform with an admin dashboard.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Chakra UI"],
    image: "https://user-images.githubusercontent.com/100846987/212459270-e62d3bd1-d9ff-4b83-9fb2-bfb3d9c32734.PNG",
    live: "https://monster-gamma.vercel.app/",
    code: `${GH}/foundit_clone`,
  },
  {
    category: "earlier",
    title: "Urban Company",
    description: "Home-services platform clone, built by a team of 4 in 5 days.",
    stack: ["React", "Chakra UI", "Swiper", "JSON Server"],
    image: "https://user-images.githubusercontent.com/101389401/194386115-bb71c308-ceeb-41a2-a9bf-700defde1c18.png",
    live: "https://urban-company-kappa.vercel.app/",
    code: "https://github.com/sonuprasad66/tense-visitor-349",
  },
  {
    category: "earlier",
    title: "Fraazo",
    description: "Online grocery store for fresh fruit and vegetables, built solo in 5 days.",
    stack: ["React", "Chakra UI", "Swiper", "JSON Server"],
    image: "https://user-images.githubusercontent.com/100846987/187068221-894765e4-7b1c-46af-b61c-cce751225e26.PNG",
    live: "https://project-fraazo.vercel.app/",
    code: `${GH}/cumbersome-order-6762`,
  },
  {
    category: "earlier",
    title: "Shine",
    description: "Online job portal, built solo in 5 days.",
    stack: ["React", "Chakra UI", "Swiper"],
    image: "https://user-images.githubusercontent.com/100846987/180617186-325a1514-9bba-4656-9051-3adfd89c8df2.PNG",
    live: "https://shine-kappa.vercel.app/",
    code: `${GH}/delicious-thunder-1104`,
  },
  {
    category: "earlier",
    title: "Overstock",
    description: "E-commerce site built by a team of 6 in 5 days.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "https://user-images.githubusercontent.com/100846987/167412414-ae5bde53-d768-4b19-a244-67ea6109defb.PNG",
    live: "https://radiant-fairy-66db6d.netlify.app/",
    code: `${GH}/Unit3_Overstock_Project`,
  },
  {
    category: "earlier",
    title: "YouTube Mini",
    description: "Ad-free YouTube search and player using the YouTube Data API.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "https://user-images.githubusercontent.com/100846987/171915023-44e6b950-8616-46b9-ad83-d5a6b67e75ad.PNG",
    live: "https://superb-panda-f470b5.netlify.app/",
    code: `${GH}/YouTube_Mini_App`,
  },
];

export const projects = allProjects.filter((p) => !p.hidden);
