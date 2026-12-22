import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiRedux,
  SiReactquery, SiShadcnui, SiMui, SiChakraui, SiNodedotjs, SiExpress,
  SiPython, SiFastapi, SiPhp, SiLaravel, SiMongodb, SiPostgresql, SiMysql,
  SiSupabase, SiFirebase, SiSqlite, SiDocker, SiGithubactions, SiVercel,
  SiExpo, SiAndroidstudio, SiXcode, SiClaude, SiRazorpay,
  SiStripe, SiShopify, SiFigma, SiPostman, SiGit, SiVite,
  SiSqlalchemy, SiJsonwebtokens, SiSocketdotio, SiGraphql,
} from "react-icons/si";
import { FaAws, FaRobot } from "react-icons/fa6";
import { RiBearSmileLine } from "react-icons/ri";
import { VscAzureDevops } from "react-icons/vsc";
import {
  TbApi, TbBrandReactNative, TbPrompt, TbBrandOpenai, TbBrandTwilio,
} from "react-icons/tb";

// Order matters: the first three (largest) groups share the top row.
export const stack = [
  {
    group: "Frontend",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Zustand", icon: RiBearSmileLine },
      { name: "Redux", icon: SiRedux },
      { name: "Material UI", icon: SiMui },
      { name: "Chakra UI", icon: SiChakraui },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "SQLAlchemy", icon: SiSqlalchemy },
      { name: "PHP", icon: SiPhp },
      { name: "Laravel", icon: SiLaravel },
      { name: "REST APIs", icon: TbApi },
      { name: "GraphQL", icon: SiGraphql },
      { name: "WebSockets", icon: SiSocketdotio },
      { name: "JWT / RBAC", icon: SiJsonwebtokens },
    ],
  },
  {
    group: "AI & Integrations",
    items: [
      { name: "OpenAI", icon: TbBrandOpenai },
      { name: "Claude", icon: SiClaude },
      { name: "LLM Integrations", icon: FaRobot },
      { name: "Prompt Engineering", icon: TbPrompt },
      { name: "Razorpay", icon: SiRazorpay },
      { name: "Stripe", icon: SiStripe },
      { name: "Twilio / WhatsApp", icon: TbBrandTwilio },
      { name: "Shopify API", icon: SiShopify },
      { name: "Figma", icon: SiFigma },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      { name: "AWS (EKS, S3)", icon: FaAws },
      { name: "Docker", icon: SiDocker },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "CI/CD", icon: SiGithubactions },
      { name: "Vercel", icon: SiVercel },
      { name: "Git", icon: SiGit },
    ],
  },
  {
    group: "Mobile",
    items: [
      { name: "React Native", icon: TbBrandReactNative },
      { name: "Expo", icon: SiExpo },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Xcode", icon: SiXcode },
    ],
  },
];
