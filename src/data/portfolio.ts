/** All text on the site lives here. Keep it in step with the resume in /public/resume. */

export const site = {
  name: "Muskan Gupta",
  role: "Web Developer moving into AI",
  title: "Muskan Gupta | Web Developer moving into AI",
  description:
    "Web developer moving into AI. LLM tools, document search (RAG) and Claude Code plugins, with a background in React, Next.js and TypeScript.",
  // A custom domain wins; otherwise Vercel sets its production domain at build time.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  location: "Nagpur, India",
  email: "muskang5677@gmail.com",
  resume: "/resume/Muskan_Gupta_Resume.pdf",
  github: "https://github.com/muss05",
  source: "https://github.com/muss05/portfolio",
  linkedin: "https://linkedin.com/in/muskan-gupta-002ab5247/",
  photo: "/profile/muskan-gupta.webp",
};

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const intro =
  "I'm a web developer at Amla Commerce, with 2+ years of building enterprise online stores in React, Next.js and TypeScript. I'm now moving into AI, building LLM tools and document search, and learning machine learning.";

export const journey = [
  {
    when: "Jul 2024",
    title: "Web development",
    text: "Joined the Znode team at Amla Commerce to work on catalog, cart, checkout and account pages.",
  },
  {
    when: "At work",
    title: "Using AI every day",
    text: "AI coding agents are part of my daily coding and debugging. I also built a Claude Code plugin for my team.",
  },
  {
    when: "On my own",
    title: "Building with LLMs",
    text: "Built WorkPilot with the OpenAI and Claude APIs, then a RAG app that runs on a local model.",
  },
  {
    when: "Now",
    title: "Going deeper",
    text: "Learning machine learning fundamentals with Python, NumPy and Pandas.",
  },
];

export const interests = [
  { title: "AI agents", text: "Agents that use tools and draft the work, then wait for a person to approve it." },
  { title: "RAG", text: "Answers that come from real documents and show their source." },
  { title: "AI interfaces", text: "LLM features that are fast, accessible and secure, where my web experience helps most." },
];

export const experience = {
  role: "Associate Web Developer",
  company: "Amla Commerce (Znode)",
  period: "Jul 2024 – Present",
  results: [
    { value: "30+", label: "reusable components, cutting effort by about 20%" },
    { value: "100+", label: "admin pages fixed for XSS" },
    { value: "150+", label: "store pages brought in line with WCAG 2.1" },
  ],
  points: [
    "Built Magician Hub, a Claude Code plugin and dashboard the engineering team uses for pull request checks, build alerts, release notes and time logging.",
    "Build storefront, admin and Page Builder features in React, Next.js and TypeScript for enterprise stores.",
    "Built drag-and-drop Page Builder components so merchants can edit pages without code.",
    "Connected REST APIs for login, catalog, cart, checkout, account and orders, and set up GA4 sales tracking.",
    "Improved Core Web Vitals with lazy loading, code splitting and image optimisation.",
  ],
};

export interface Project {
  title: string;
  text: string;
  points: string[];
  tech: string;
  image?: { src: string; alt: string };
  terminal?: { command: string; answer: string; source: string };
  live?: string;
  code?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    title: "WorkPilot",
    text: "A work assistant for developers that brings GitHub, Jira and time logs into one place. The live demo runs on sample data.",
    points: [
      "Prepares a morning brief and summarises it with OpenAI or Claude.",
      "Drafts Jira time logs from pull requests, ready to review and save in one click.",
      "Checks whether a release is ready and shows the evidence behind each suggestion.",
    ],
    tech: "Next.js, TypeScript, OpenAI API, Claude API, Jira API, Zod",
    image: { src: "/projects/workpilot.jpg", alt: "WorkPilot home page" },
    live: "https://work-pilot-65l6.vercel.app/",
    code: "https://github.com/muss05/Workpilot",
  },
  {
    title: "Document Q&A (RAG)",
    text: "Ask questions about your own documents and get answers with the page or section they came from.",
    points: [
      "Reads PDF, Word, Markdown, CSV and web pages.",
      "Combines vector search with keyword search, and says so when the answer is not in the documents.",
      "Runs fully on a local machine at no cost, with 100+ automated tests.",
    ],
    tech: "TypeScript, Node.js, LanceDB, BM25, Ollama",
    terminal: {
      command: 'npm run query -- "How long is the battery warranty on e-bikes?"',
      answer: "The battery warranty on e-bikes is 2 years or 500 full charge cycles, whichever comes first [2].",
      source: "[2] warranty.pdf, page 2",
    },
    code: "https://github.com/muss05/rag-project",
  },
  {
    title: "AI Page Builder",
    text: "Turns a plain-English prompt or a screenshot into an editable store page.",
    points: [
      "Checks the generated widgets before they reach the page, so results stay on brand.",
      "Made pages about 30% faster to create in the prototype.",
    ],
    tech: "React, Next.js, LLM API",
    note: "Team project, IdeaFest hackathon",
  },
  {
    title: "ShopSphere",
    text: "A full-stack online store, from product search to order history.",
    points: [
      "Search with filters, sorting and server-side pagination.",
      "Login, cart, wishlist, coupons and checkout.",
      "Admin dashboard for products and orders, on a 12-model database.",
    ],
    tech: "Next.js, React, TypeScript, Prisma, Zustand, TanStack Query, Jest",
    live: "https://shopsphere-nine-phi.vercel.app/",
    code: "https://github.com/muss05/shopsphere",
  },
];

export const skills = [
  { group: "AI", items: "OpenAI, Claude and Gemini APIs, prompt engineering, RAG (embeddings, BM25, hybrid search), Claude Code plugins" },
  { group: "Frontend", items: "React, Next.js (App Router), TypeScript, JavaScript (ES6+), Tailwind CSS, Zustand, TanStack Query" },
  { group: "Backend and data", items: "REST APIs, Python, SQL, Prisma, PostgreSQL" },
  { group: "Quality", items: "WCAG 2.1 and ARIA, Core Web Vitals, Lighthouse, XSS prevention" },
  { group: "Tools", items: "Git, GitHub, Jira, Postman, Vercel, Chrome DevTools, Google Analytics 4, Agile/Scrum" },
];

export const awards = [
  { title: "Shining Star Award", detail: "Amla Commerce, 2026" },
  { title: "Quarterly Performer Award", detail: "Amla Commerce, Q3 2025 and Q2 2026" },
  { title: "Gold Medal, B.E. Computer Science", detail: "Jiwaji University, 2023" },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science",
  detail: "Institute of Engineering, Jiwaji University, 2023. CGPA 9.2/10.",
};

export const certifications: { title: string; issuer: string; href?: string }[] = [
  { title: "Claude Academy", issuer: "Anthropic, 2026" },
  { title: "Namaste AI: LLMs, RAG and AI Agents", issuer: "NamasteDev", href: "/certificates/namaste-ai-namastedev.webp" },
  { title: "Python Programming", issuer: "Udemy, 2026" },
];
