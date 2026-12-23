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
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const intro = [
  "I build online stores with React, Next.js and TypeScript at Amla Commerce, the company behind the Znode e-commerce platform. Most of my work is on catalog, cart and checkout pages, where speed, accessibility and security matter.",
  "I also build tools with LLMs, including a Claude Code plugin my team uses.",
];

export const experience = {
  role: "Associate Web Developer",
  company: "Amla Commerce (Znode)",
  period: "Jul 2024 – Present",
  points: [
    "Build storefront, admin and Page Builder features in React, Next.js and TypeScript. Designed 30+ reusable components, which cut development effort by about 20%.",
    "Fixed XSS vulnerabilities across 100+ admin pages and brought 150+ store pages in line with WCAG 2.1.",
    "Built Magician Hub, a Claude Code plugin the engineering team uses for pull request checks, release notes and time logging.",
    "Connected REST APIs for login, catalog, cart, checkout and orders, and set up GA4 sales tracking.",
  ],
  awards: "Shining Star Award 2026. Quarterly Performer Award, Q3 2025 and Q2 2026.",
};

export interface Project {
  title: string;
  text: string;
  tech: string;
  image?: { src: string; alt: string };
  live?: string;
  code?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    title: "WorkPilot",
    text: "A work assistant for developers. It brings GitHub, Jira and time logs together, summarises the day with OpenAI or Claude, and drafts Jira time logs to review before saving. The live demo runs on sample data.",
    tech: "Next.js, TypeScript, OpenAI API, Claude API, Jira API",
    image: { src: "/projects/workpilot.jpg", alt: "WorkPilot home page" },
    live: "https://work-pilot-65l6.vercel.app/",
    code: "https://github.com/muss05/Workpilot",
  },
  {
    title: "ShopSphere",
    text: "A full-stack online store with search, filters, cart, wishlist, coupons, checkout, order history and an admin dashboard, built on a 12-model database.",
    tech: "Next.js, React, TypeScript, Prisma, Zustand, TanStack Query",
    image: { src: "/projects/shopsphere.jpg", alt: "ShopSphere home page" },
    live: "https://shopsphere-nine-phi.vercel.app/",
    code: "https://github.com/muss05/shopsphere",
  },
  {
    title: "Document Q&A (RAG)",
    text: "Answers questions from your own documents and cites the page it used. Combines vector and keyword search, and runs fully on a local machine.",
    tech: "TypeScript, Node.js, LanceDB, BM25, Ollama",
    code: "https://github.com/muss05/rag-project",
  },
  {
    title: "AI Page Builder",
    text: "Turns a plain-English prompt or a screenshot into an editable store page. In the prototype, pages were about 30% faster to create.",
    tech: "React, Next.js, LLM API",
    note: "Team project, IdeaFest hackathon",
  },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Zustand, TanStack Query" },
  { group: "Backend and data", items: "REST APIs, Python, SQL, Prisma, PostgreSQL" },
  { group: "AI", items: "OpenAI, Claude and Gemini APIs, prompt engineering, RAG, Claude Code plugins" },
  { group: "Quality", items: "WCAG 2.1, Core Web Vitals, XSS prevention, GA4" },
  { group: "Tools", items: "Git, GitHub, Jira, Postman, Vercel" },
];

export const education = {
  degree: "B.E. Computer Science, Gold Medalist",
  detail: "Institute of Engineering, Jiwaji University, 2023. CGPA 9.2/10.",
};

export const certifications: { title: string; issuer: string; href?: string }[] = [
  { title: "Claude Academy", issuer: "Anthropic, 2026" },
  { title: "Namaste AI: LLMs, RAG and AI Agents", issuer: "NamasteDev", href: "/certificates/namaste-ai-namastedev.webp" },
  { title: "Python Programming", issuer: "Udemy, 2026" },
];
