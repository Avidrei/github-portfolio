// Single source of truth for portfolio content.

export const email = "drcauba@gmail.com";

export const socials = [
  { label: "Email", text: email, href: `mailto:${email}` },
  { label: "LinkedIn", text: "linkedin.com/in/davidcauba", href: "https://linkedin.com/in/davidcauba" },
  { label: "GitHub", text: "github.com/Avidrei", href: "https://github.com/Avidrei" },
];

// "usedIn" only names work that is known to use the technology.
export type Tech = { name: string; usedIn: string };

export const stack: { name: string; items: Tech[] }[] = [
  {
    name: "Languages",
    items: [
      { name: "Python", usedIn: "Xenon Health, DevHub, R.E.I. and my thesis" },
      { name: "TypeScript", usedIn: "DevHub and Portfolio" },
      { name: "JavaScript", usedIn: "Cornelia Charms and my thesis demo" },
      { name: "Go", usedIn: "backend work at Xenon Health" },
      { name: "Java", usedIn: "small games I make for fun" },
      { name: "Lua", usedIn: "creating some Roblox games" },
    ],
  },
  {
    name: "Web and data",
    items: [
      { name: "React", usedIn: "DevHub, R.E.I., Cornelia Charms and this site" },
      { name: "Next.js", usedIn: "R.E.I., Cornelia Charms, S.M.I.L.E. and this site" },
      { name: "FastAPI", usedIn: "Xenon Health, DevHub and R.E.I." },
      { name: "PostgreSQL", usedIn: "Xenon Health, DevHub and U.S.T.A.P." },
    ],
  },
  {
    name: "AI and cloud",
    items: [
      { name: "PyTorch", usedIn: "my thesis, to train and evaluate image models" },
      { name: "Microsoft Azure", usedIn: "Xenon Health and U.S.T.A.P." },
    ],
  },
];

export const alsoUsed = "AWS, Docker, CI/CD, FAISS, scikit-learn and Pandas";

export const experience = [
  {
    company: "Xenon Health",
    role: "Software Developer Engineer Associate",
    period: "SEPT 2026 – PRESENT",
    metrics: [
      { value: "50+", label: "pull requests delivered"},
      { value: "100%", label: "of peer pull requests reviewed" },
    ],
    points: [
      "Extracted a microservice from a monolithic application, improving system architecture and scalability.",
      "Work on backend services in Go and FastAPI, using both Azure and AWS.",
      "Migrated spreadsheet workflows into PostgreSQL databases on Azure and added automation for data processing and reporting.",
      "Configured Azure CI/CD pipelines for integration testing and for staging and production deployments.",
    ],
  },
  {
    company: "University of Santo Tomas",
    role: "Software Engineer Intern",
    period: "MAR – JUN 2026",
    metrics: [
      { value: "30+", label: "pull requests delivered" },
      { value: "75%", label: "of peer pull requests reviewed" },
      { value: "50%", label: "faster review turnaround" },
    ],
    points: [
      "Built and launched a machine learning-driven forecasting model at a university scale, improving decision-making for involved stakeholders.",
      "Designed a cloud analytics dashboard with role-based access control, giving university offices a secure way to plan resources from the forecasts.",
    ],
  },
  {
    company: "Smile Solutions",
    role: "Software Engineer (Part Time)",
    period: "SEPT 2024 – MAY 2025",
    metrics: [
      { value: "50%", label: "improvement in operational efficiency" },
      { value: "85%", label: "rating of user satisfaction" },
    ],
    points: [
      "Developed a centralized patient record system across multiple branches, enhancing data accessibility and management.",
      "Implemented an automated scheduling system, streamlining appointment management and reducing administrative workload.",
      "Led the team in developing a user-friendly interface for both staff and patients, improving overall user experience.",
    ],
  },
];

// Add a link only when the page is public.
export type ProjectLink = { label: "GitHub" | "Live site"; href: string };

export type FeaturedProject = {
  id: "devhub" | "rei" | "cornelia";
  title: string;
  subtitle: string;
  role?: string;
  summary: string;
  details: { label: string; text: string }[];
  stack: string[];
  links: ProjectLink[];
};

export const featured: FeaturedProject[] = [
  {
    id: "devhub",
    title: "DevHub",
    subtitle: "Keeps documentation in step with the code",
    summary:
      "Documentation falls behind as code changes. DevHub follows merged pull requests, finds the documents they affect and drafts the updates.",
    details: [
      { label: "What I built", text: "The AI agent, a page for reviewing its drafts and a pull request tracker." },
      { label: "How it works", text: "Ordinary code gathers the facts and checks each draft, AI does the writing, and people can review it." },
      { label: "Result", text: "A working MVP, built as an internal tool." },
    ],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Claude"],
    links: [],
  },
  {
    id: "rei",
    title: "R.E.I.",
    subtitle: "Retrieval & Execution Interface for AI Reasoning",
    role: "AI Engineer, Full-Stack Developer",
    summary:
      "Finding your way around an unfamiliar codebase takes time. R.E.I. lets you ask about a repository in plain words and answers from its code.",
    details: [
      { label: "What I built", text: "Repository parsing, semantic search, context management and observability." },
      { label: "How it works", text: "FAISS finds the relevant code first, then Gemini uses it to answer." },
      { label: "Result", text: "One workspace for exploring code and getting AI help with it." },
    ],
    stack: ["Next.js", "FastAPI", "Gemini", "FAISS"],
    links: [],
  },
  {
    id: "cornelia",
    title: "Cornelia Charms",
    subtitle: "An online store with AI built in",
    role: "Full-Stack Developer, AI Engineer",
    summary:
      "A small business selling handmade charms needed a home online. This store lets customers browse and get help, and shows the owner how sales are going.",
    details: [
      { label: "What I built", text: "The storefront, backend services and analytics dashboards." },
      { label: "How it works", text: "Gemini handles support, recommendations and searches in the shopper's own words." },
      { label: "Result", text: "Selling, customer support and analytics in one place." },
    ],
    stack: ["Next.js", "FastAPI", "Gemini", "Supabase"],
    links: [{ label: "Live site", href: "https://cornelia-charms.vercel.app/" }],
  },
];

export type SecondaryProject = {
  title: string;
  fullName?: string; // what an acronym stands for
  kind: string;
  description: string;
  stack: string[];
  image?: string;
  links: ProjectLink[];
};

export const secondary: SecondaryProject[] = [
  {
    title: "SCC Detection in Low-Quality Histopathology Images",
    kind: "Undergraduate thesis",
    description:
      "Detects squamous cell carcinoma, a skin cancer, with ConvNeXt and CoAtNet. Stain normalization evens out the images, and Grad‑CAM shows what the models focus on.",
    stack: ["PyTorch", "scikit-learn", "React"],
    image: "/images/Thesis.png",
    links: [{ label: "GitHub", href: "https://github.com/Avidrei/SCC_ML" }],
  },
  {
    title: "U.S.T.A.P.",
    fullName: "UST Analytics Project",
    kind: "Enrollment forecasting",
    description: "Predicts student enrollment and presents the forecasts in dashboards, so university offices can plan their resources.",
    stack: ["Next.js", "PostgreSQL", "Docker", "Azure"],
    links: [],
  },
  {
    title: "S.M.I.L.E.",
    fullName: "Scheduling, Management and Information Logs Engine",
    kind: "Clinic management",
    description:
      "Centralizes patient records across a dental clinic's branches and automates scheduling, improving operational efficiency by 50%.",
    stack: ["Next.js", "NoSQL"],
    image: "/images/Smile.png",
    links: [{ label: "Live site", href: "https://smile-two.vercel.app" }],
  },
];

export const approach = [
  { title: "Explore", text: "Understand the problem, the requirements and the systems already in place." },
  { title: "Architect", text: "Design the system, its data flow and the technical approach." },
  { title: "Build", text: "Implement it, integrate it and deploy it." },
  { title: "Refine", text: "Test, review, optimize and improve." },
];
