// ============================================================================
//  ✏️  EDIT YOUR PORTFOLIO HERE  —  this is the single source of truth.
// ----------------------------------------------------------------------------
//  Every section of the site (hero, about, skills, experience, projects,
//  education, contact, chat box) reads from this one object. Change the text /
//  arrays below and the whole site updates automatically.
//
//  HOW TO UPDATE CONTENT AFTER IT'S LIVE ON VERCEL:
//    1. Edit the values in this file.
//    2. Commit & push to GitHub (git add . && git commit -m "..." && git push).
//    3. Vercel auto-redeploys in ~1–2 min — your changes go live. No other file
//       needs to change.
//
//  RESUME LINK: do NOT hard-code it here. The "Resume" buttons use the /resume
//  route, which reads the RESUME_URL environment variable in Vercel. To change
//  your resume, update RESUME_URL in Vercel → Settings → Environment Variables
//  (no code change needed). See app/resume/route.ts.
//
//  Tips: keep the quotes and commas intact; only change the text inside quotes.
//  To add an item to a list, copy an existing { ... } block and edit it.
// ============================================================================

export const profile = {
  name: "Syed Faraaz Ali",
  title: "Full Stack Software Development Engineer",
  tagline: "I build and ship scalable web & cloud applications.",
  location: "Hyderabad, India, (On-site/Remote)",
  email: "faraazalisyed@gmail.com",
  phone: "+91 7569656286",
  links: {
    linkedin: "https://www.linkedin.com/in/syed-faraaz-ali-446767175/",
    // The resume link is served via the /resume route, which redirects to the
    // RESUME_URL environment variable on Vercel. Update it in Vercel + redeploy
    // and every "Resume" button across the site reflects the new link — no code change.
    resume: "/resume",
    email: "mailto:faraazalisyed@gmail.com",
  },
  summary:
    "Full Stack Software Development Engineer with strong experience building and deploying scalable web and cloud applications. Skilled in .NET, Angular, Azure and CI/CD pipelines using Azure DevOps. Hands-on expertise in API development, database design, frontend integration, and automation using Puppeteer. Experienced in Agile environments, contributing to high-quality code, testing, and iterative delivery. Proven ability to manage end-to-end project lifecycles, collaborate with cross-functional teams, and deliver reliable, efficient software solutions.",

  // Highlight stats for the hero / about section.
  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Optimized System Design", value: "Generative AI" },
    { label: "Domains Shipped", value: "Health · Sales · Enterprise" },
  ],

  skillGroups: [
    {
      category: "Languages",
      items: ["C#", "Java", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
    },
    {
      category: "Backend & Cloud",
      items: [
        "ASP.NET & .NET Core",
        "Node.js",
        "Azure Functions",
        "Azure Cosmos DB",
        "REST API Development",
        "Cloud Computing",
      ],
    },
    {
      category: "Frontend",
      items: ["Angular", "React", "React Native", "Material UI", "Tailwind CSS"],
    },
    {
      category: "Data",
      items: ["SQL / Relational DBs", "MySQL", "Azure Cosmos DB", "PhpMyAdmin"],
    },
    {
      category: "DevOps & Practices",
      items: [
        "Azure DevOps",
        "CI/CD Pipelines",
        "Puppeteer Automation",
        "Agile / Scrum",
        "Manual Testing & Debugging",
      ],
    },
  ],

  experience: [
    {
      role: "Software Development Engineer",
      company: "IICL",
      period: "Mar 2024 – Present",
      location: "Hyderabad",
      points: [
        "Full stack developer on internal SaaS products — iDental & AI-SDR.",
        "Contributed to website development in parallel with product work.",
        "Served as a Software consultant for Microsoft, gaining end-to-end exposure to Automation, Azure DevOps, and CI/CD pipelines.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Dentistry Automation",
      period: "Jul 2023 – Jan 2024",
      location: "Hyderabad",
      points: [
        "Built robust cloud-based SaaS solutions for the dentistry domain.",
        "Worked in iterative sprints for a responsive, adaptive delivery approach.",
        "Owned API development for a product transforming dental practice and DSO operations.",
      ],
    },
  ],

  projects: [
    {
      name: "iDental AI",
      org: "IICL",
      role: "Full Stack Engineer",
      domain: "Healthcare",
      period: "2025",
      blurb:
        "Sole developer owning the complete application lifecycle — from requirement gathering and feature development to bug fixes, backend services, frontend delivery, and database management.",
      achievements: [
        "Refactored the data import and migration pipeline to improve bulk-import performance by 3×, significantly reducing processing time.",
        "Designed and shipped an Excel export feature for imported datasets, improving reporting accessibility and operational transparency.",
        "Reduced patient-module load time from minutes to seconds on large datasets through pagination, database indexing, and query optimization.",
      ],
      stack: ["Node.js", "Angular", "MySQL", "PhpMyAdmin"],
    },
    {
      name: "AI SDR",
      org: "IICL",
      role: "Frontend Developer",
      domain: "Sales",
      period: "2025",
      blurb:
        "Designed and developed a responsive, scalable frontend architecture, collaborating with cross-functional teams to elevate the overall user experience.",
      achievements: [
        "Translated Figma designs into pixel-perfect, production-ready UI components, ensuring visual consistency across the application.",
        "Engineered reusable, API-driven dynamic table components that improved maintainability and eliminated code duplication.",
      ],
      stack: ["React Native", "Tailwind CSS"],
    },
    {
      name: "Microsoft (Contractual)",
      org: "IICL → Microsoft",
      role: "Software Development Engineer",
      domain: "Enterprise",
      period: "Mar 2024 – Sep 2025",
      blurb:
        "Contributed to enterprise-grade application development as a contract engineer, building and maintaining scalable backend and frontend components with a focus on performance, reliability, and maintainability.",
      achievements: [
        "Designed and developed the Employee Details UI in the internal admin portal, integrating Azure Cosmos DB to securely fetch and display employee data within the Connect application.",
        "Implemented end-to-end Puppeteer automation to validate the employee-to-manager workflow, ensuring accurate UI behaviour while reducing manual testing effort.",
        "Established structured UAT and DEV deployment stages through YAML pipeline configuration for the RPI team, eliminating direct production dependencies and improving release safety.",
      ],
      stack: [
        ".NET Core",
        "React",
        "Cosmos DB",
        "MySQL",
        "Azure Functions",
        "Puppeteer",
      ],
    },
  ],

  education: [
    {
      degree: "B.Tech, Information Technology",
      school: "Nawab Shah Alam College",
    },
  ],

  certificates: [
    {
      name: "Generative AI Software Development",
      issuer: "Simplilearn",
      date: "Jan 2026",
      blurb:
        "Strengthened understanding of Large Language Models (LLMs), prompt engineering, AI-powered application development, and model integration & deployment.",
    },
  ],
} as const;

export type Profile = typeof profile;
