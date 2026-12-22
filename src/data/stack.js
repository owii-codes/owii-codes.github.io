import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiRedux,
  SiReactquery, SiShadcnui, SiMui, SiChakraui, SiNodedotjs, SiExpress,
  SiPython, SiFastapi, SiPhp, SiLaravel, SiMongodb, SiPostgresql, SiMysql,
  SiSupabase, SiFirebase, SiSqlite, SiDocker, SiGithubactions, SiVercel,
  SiExpo, SiAndroidstudio, SiXcode, SiClaude, SiRazorpay,
  SiStripe, SiShopify, SiFigma, SiPostman, SiGit, SiVite,
  SiSqlalchemy, SiJsonwebtokens, SiSocketdotio, SiGraphql,
  SiPydantic, SiWhatsapp, SiHtml5, SiBootstrap, SiAndroid, SiApple,
  SiGoogle, SiGooglegemini, SiSwagger,
} from "react-icons/si";
import { FaAws, FaRobot } from "react-icons/fa6";
import { RiBearSmileLine } from "react-icons/ri";
import { VscAzureDevops } from "react-icons/vsc";
import {
  TbApi, TbBrandReactNative, TbPrompt, TbBrandOpenai, TbBrandTwilio,
  TbUserShield, TbKey, TbWebhook, TbMessageChatbot, TbTruckDelivery, TbMail,
} from "react-icons/tb";

// Order matters: the first three (largest) groups share the top row.
export const stack = [
  {
    group: "Frontend",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vite", icon: SiVite },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Zustand", icon: RiBearSmileLine },
      { name: "Redux", icon: SiRedux },
      { name: "Material UI", icon: SiMui },
      { name: "Chakra UI", icon: SiChakraui },
      { name: "HTML5 & CSS3", icon: SiHtml5 },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Figma", icon: SiFigma },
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
      { name: "Pydantic", icon: SiPydantic },
      { name: "PHP", icon: SiPhp },
      { name: "Laravel", icon: SiLaravel },
      { name: "REST APIs", icon: TbApi },
      { name: "GraphQL", icon: SiGraphql },
      { name: "WebSockets", icon: SiSocketdotio },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "RBAC", icon: TbUserShield },
      { name: "OAuth 2.0", icon: TbKey },
      { name: "Webhooks", icon: TbWebhook },
      { name: "Swagger", icon: SiSwagger },
    ],
  },
  {
    group: "AI & Integrations",
    items: [
      { name: "OpenAI", icon: TbBrandOpenai },
      { name: "Claude", icon: SiClaude },
      { name: "Google AI Studio", icon: SiGooglegemini },
      { name: "Google Flow", icon: SiGoogle },
      { name: "LLM Integrations", icon: FaRobot },
      { name: "Twilio", icon: TbBrandTwilio },
      { name: "Prompt Engineering", icon: TbPrompt },
      { name: "AI Chatbots", icon: TbMessageChatbot },
      { name: "Razorpay", icon: SiRazorpay },
      { name: "Stripe", icon: SiStripe },
      { name: "Shiprocket", icon: TbTruckDelivery },
      { name: "WhatsApp API", icon: SiWhatsapp },
      { name: "SendGrid", icon: TbMail },
      { name: "Shopify API", icon: SiShopify },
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
    group: "Cloud, DevOps & Tools",
    items: [
      { name: "AWS (EKS, S3)", icon: FaAws },
      { name: "Docker", icon: SiDocker },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "CI/CD", icon: SiGithubactions },
      { name: "Vercel", icon: SiVercel },
      { name: "Git", icon: SiGit },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    group: "Mobile",
    items: [
      { name: "React Native", icon: TbBrandReactNative },
      { name: "Expo", icon: SiExpo },
      { name: "Android", icon: SiAndroid },
      { name: "iOS", icon: SiApple },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Xcode", icon: SiXcode },
    ],
  },
];
