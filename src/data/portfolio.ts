/** All text on the site lives here. Keep it in step with the resume in /public/resume. */

export const site = {
  name: "Muskan Gupta",
  role: "Web Developer",
  title: "Muskan Gupta | Web Developer",
  description:
    "Web developer at Amla Commerce (Znode) working with React, Next.js and TypeScript, and building tools with LLMs.",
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
  linkedin: "https://linkedin.com/in/muskan-gupta-002ab5247/",
  photo: "/profile/muskan-gupta.webp",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const intro =
  "I build online stores with React, Next.js and TypeScript at Amla Commerce, the company behind the Znode e-commerce platform. I also build tools with LLMs, including a Claude Code plugin my team uses.";

export const about = [
  "I started on the frontend because I like work people can see and use. At Amla Commerce I work on the catalog, cart, checkout and account pages that shoppers use every day, so speed, accessibility and security matter more than looks alone.",
  "Using AI tools at work made me curious about how they are built. I began with a small plugin for my own team, then moved on to projects with OpenAI, Claude and document search. I like tools that prepare the work and leave the final decision to a person.",
];

export const experience = {
  role: "Associate Web Developer",
  company: "Amla Commerce (Znode)",
  period: "Jul 2024 – Present",
  points: [
    "Build storefront, admin and Page Builder features in React, Next.js and TypeScript for enterprise stores.",
    "Designed 30+ reusable UI components, which cut development effort by about 20%.",
    "Fixed XSS vulnerabilities across 100+ admin pages and brought 150+ store pages in line with WCAG 2.1.",
    "Built Magician Hub, a Claude Code plugin and dashboard the engineering team uses for pull request checks, build alerts, release notes and time logging.",
    "Built drag-and-drop Page Builder components so merchants can edit pages without code.",
    "Connected REST APIs for login, catalog, cart, checkout, account and orders, and set up GA4 sales tracking.",
    "Improved Core Web Vitals with lazy loading, code splitting and image optimisation.",
  ],
  tech: "React, Next.js, TypeScript, REST APIs, GA4, DOMPurify, Jira",
};

export interface Project {
  title: string;
  text: string;
  points: string[];
  tech: string;
  image?: { src: string; alt: string };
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
    title: "ShopSphere",
    text: "A full-stack online store, from product search to order history.",
    points: [
      "Search with filters, sorting and server-side pagination.",
      "Login, cart, wishlist, coupons and checkout.",
      "Admin dashboard for products and orders, on a 12-model database.",
    ],
    tech: "Next.js, React, TypeScript, Prisma, Zustand, TanStack Query, Jest",
    image: { src: "/projects/shopsphere.jpg", alt: "ShopSphere home page" },
    live: "https://shopsphere-nine-phi.vercel.app/",
    code: "https://github.com/muss05/shopsphere",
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
];

export const skills = [
  { group: "Frontend", items: "React, Next.js (App Router), TypeScript, JavaScript (ES6+), Tailwind CSS, Zustand, TanStack Query" },
  { group: "Backend and data", items: "REST APIs, Python, SQL, Prisma, PostgreSQL" },
  { group: "AI", items: "OpenAI, Claude and Gemini APIs, prompt engineering, RAG (embeddings, BM25, hybrid search), Claude Code plugins" },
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
