import { profile } from "./profile";

// Static, pre-defined Q&A for the on-site query chat box.
// No AI / no network calls — answers are hand-written from the resume.
export type QA = {
  q: string;
  a: string;
};

export const faqs: QA[] = [
  {
    q: "What's your experience with Azure?",
    a: `I've worked hands-on with Azure across cloud and DevOps. At Microsoft (contract) I integrated Azure Cosmos DB to securely fetch and display employee data, and I've used Azure Functions, Azure DevOps, and built CI/CD pipelines end to end — including structured UAT/DEV deployment stages via YAML pipeline configs.`,
  },
  {
    q: "Are you a fit for a backend / .NET role?",
    a: `Yes. My core backend stack is ASP.NET & .NET Core with C#, plus REST API development, SQL/relational databases, Cosmos DB, and Azure Functions. I've owned API development end to end on SaaS products and at Microsoft — focusing on performance, reliability, and clean integration with the frontend.`,
  },
  {
    q: "Tell me about the iDental project.",
    a: `iDental AI is an internal healthcare SaaS where I was the sole developer across the full lifecycle. Highlights: I refactored data import/migration logic to improve bulk import performance by 3×, built an Excel export feature for imported datasets, and cut the patient module's load time from minutes to seconds using pagination, DB indexing, and query optimization. Stack: Node.js, Angular, MySQL.`,
  },
  {
    q: "What did you do at Microsoft?",
    a: `I worked as a contract Software Development Engineer on enterprise-grade applications. I built the Employee Details UI in the internal admin portal (integrated with Azure Cosmos DB), wrote end-to-end Puppeteer automation to validate the employee-to-manager workflow, and introduced structured UAT/DEV deployment stages via YAML pipelines for the RPI team — removing direct production dependencies.`,
  },
  {
    q: "What's your strongest tech stack?",
    a: `Full stack: .NET Core / C# and Node.js on the backend, Angular and React (incl. React Native) on the frontend, with SQL, MySQL, and Cosmos DB for data. Add Azure (Functions, DevOps, CI/CD) and Puppeteer automation, and that's my sweet spot — shipping cloud SaaS end to end.`,
  },
  {
    q: "What's your education & certifications?",
    a: `B.Tech in Information Technology from Nawab Shah Alam College (2019). I also completed a Generative AI Software Development certification from Simplilearn (Jan 2026), covering LLMs, prompt engineering, and AI app integration/deployment.`,
  },
  {
    q: "How can I contact you?",
    a: `Easiest ways: email me at ${profile.email}, call ${profile.phone}, or connect on LinkedIn (syed-faraaz-ali). I'm based in ${profile.location} and open to full-stack & cloud engineering opportunities.`,
  },
];

export const chatGreeting = `👋 Hi! Pick a question below and I'll answer it instantly. (This is a quick query box — no AI, just straight answers about my work.)`;
