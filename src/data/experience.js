// Newest first. type: "work" | "education"
// relevant: true marks software roles. Experience years on the site are
// calculated from these periods, so they stay correct as time passes.

export const experience = [
  {
    type: "work",
    role: "Software Engineer",
    org: "Path Saathi (Ampersand Group)",
    place: "Hyderabad",
    period: "Aug 2026 - Present",
    relevant: true, // counts toward software experience
    current: true,
    link: "https://pathsaathi.com",
    points: [
      "Build government-backed platforms with a focus on scalable, reliable solutions - the Path Saathi platform, an ERP for MSSDS (MIDC & MSBTE), the Learning Management System, AI Skill Passport interviews, Job Drive and JobPortal.",
      "Develop full stack and cross-platform applications, designing both frontend and backend services.",
      "Work across LMS, ERP and job portal products, and integrate AI/LLM capabilities into them.",
    ],
    tags: ["Next.js", "React", "Python", "FastAPI", "PostgreSQL", "GraphQL", "Docker", "AWS", "Azure DevOps"],
  },
  {
    type: "work",
    role: "MERN Full Stack Developer",
    org: "Technocrats Horizons Compusoft Pvt Ltd",
    place: "Hyderabad",
    period: "Jun 2025 - Jul 2026",
    relevant: true, // counts toward software experience
    points: [
      "Led end-to-end delivery of e-commerce, LMS and AI-driven SaaS platforms (ThreeView AI, Nippon Ply, Team Hub).",
      "Integrated LLMs, prompt engineering and AI automation workflows - cutting manual content effort by ~50%.",
      "Built payment, shipping and messaging integrations: Razorpay, Stripe, Shiprocket, Twilio, WhatsApp, SendGrid.",
      "Owned RBAC, CI/CD pipelines and performance work; mentored junior developers.",
    ],
    tags: ["React", "Node.js", "TypeScript", "MongoDB", "AWS", "LLMs"],
  },
  {
    type: "work",
    role: "Full Stack MERN, iOS & Android Developer",
    org: "Explore & Do Technologies Pvt Ltd",
    place: "Hyderabad",
    period: "May 2023 - May 2025",
    relevant: true, // counts toward software experience
    points: [
      "Shipped 15 products end to end: 5 web platforms, 5 Android apps and 5 iOS apps, owning the full SDLC from requirements and design to testing, release and deployment.",
      "Built cross-platform mobile apps in React Native, with one codebase serving both Android and iOS, released through Android Studio and Xcode.",
      "Designed REST APIs, authentication and database layers in Node.js/Express and PHP/Laravel, and integrated third-party services to extend each product.",
      "Improved performance and responsiveness through profiling and refactoring, and kept apps stable with debugging, bug fixing and code reviews.",
    ],
    tags: ["React Native", "React", "JavaScript", "Node.js", "Express", "PHP", "Laravel", "MySQL", "REST APIs", "Android Studio", "Xcode"],
  },
  {
    type: "education",
    role: "Full Stack Web Development",
    org: "Masai School",
    place: "Bengaluru",
    period: "Jan 2022 - Jan 2023",
    points: [
      "Intensive full stack MERN program - 4 collaborative and 4 individual projects, 20+ mini projects.",
      "Built clones of foundit, Urban Company, Fraazo, Shine and Overstock in 5-day sprints, solo and in teams of up to 6.",
      "Earned Masai's Concept Explainer Marathon and Node Package Manager certifications.",
    ],
  },
  {
    type: "work",
    role: "Customer Executive",
    org: "Dish TV",
    place: "Freelance, Remote",
    period: "Apr 2021 - Jan 2022",
    points: [
      "Resolved customer queries in real time with a 90% CSAT score.",
      "Handled subscriber questions on recharges, packs and set-top box issues over calls and chat.",
      "Built the communication and problem-solving habits I now use with clients and stakeholders.",
    ],
  },
  {
    type: "education",
    role: "Inspection & Quality Control",
    org: "Indo Danish Tool Room",
    place: "Jamshedpur",
    period: "Jul 2018 - Jan 2019",
    points: [
      "Selected through the Jharkhand Skill Development Mission Society (JSDMS).",
      "Trained in inspection methods and quality control for precision manufacturing.",
      "Hands-on practice with measuring instruments such as vernier calipers, micrometers and gauges.",
    ],
  },
  {
    type: "education",
    role: "B.Tech, Mechanical Engineering",
    org: "GL Bajaj Institute of Technology & Management",
    place: "Greater Noida",
    period: "Aug 2013 - Jun 2017",
    points: [
      "Graduated with 75.92%.",
      "Studied thermodynamics, manufacturing processes, machine design and engineering drawing.",
      "Built the analytical, problem-solving foundation that carried into software engineering.",
    ],
  },
];

// ─── Years of experience ────────────────────────────────────────────────
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toIndex(text) {
  if (/present/i.test(text)) { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); }
  const [mon, year] = text.trim().split(/\s+/);
  return Number(year) * 12 + MONTHS.indexOf(mon);
}

function monthsIn(period) {
  const [from, to] = period.split(" - ");
  return toIndex(to) - toIndex(from) + 1; // both months count
}

// 44 months -> "3.5+", 48 -> "4+": rounded down to the half year.
function asYears(months) {
  const half = Math.floor(months / 6) / 2;
  return `${half}+`;
}

const work = experience.filter((e) => e.type === "work");
export const experienceYears = {
  relevant: asYears(work.filter((e) => e.relevant).reduce((n, e) => n + monthsIn(e.period), 0)),
  total: asYears(work.reduce((n, e) => n + monthsIn(e.period), 0)),
};
