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
      { name: "Lua", usedIn: "" },
    ],
  },
  {
    name: "Web and data",
    items: [
      { name: "React", usedIn: "DevHub, R.E.I., Cornelia Charms and this site" },
      { name: "Next.js", usedIn: "R.E.I., Cornelia Charms, S.M.I.L.E. and this site" },
      { name: "FastAPI", usedIn: "Xenon Health, DevHub and R.E.I." },
      { name: "PostgreSQL", usedIn: "Xenon Health, DevHub and Enrollment Forecasting" },
    ],
  },
  {
    name: "AI and cloud",
    items: [
      { name: "PyTorch", usedIn: "my thesis, to train and evaluate image models" },
      { name: "Microsoft Azure", usedIn: "Xenon Health and Enrollment Forecasting" },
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
];

// Add a link only when the page is public.
export type ProjectLink = { label: "GitHub" | "Live site"; href: string };

export type FeaturedProject = {
  id: "devhub" | "rei" | "cornelia";
  title: string;
  subtitle: string;
  role?: string;
  story: { label: string; text: string }[];
  stack: string[];
  links: ProjectLink[];
};

export const featured: FeaturedProject[] = [
  {
    id: "devhub",
    title: "DevHub",
    subtitle: "Keeps documentation in step with the code",
    story: [
      { label: "Problem", text: "Documentation falls behind the code it describes." },
      { label: "My part", text: "I built an agent that follows merged pull requests, finds the documents they affect and drafts the updates." },
      { label: "Key decision", text: "Ordinary code gathers and checks, AI writes, and a person can review each draft." },
      { label: "Outcome", text: "A working internal tool, still in development." },
    ],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Claude"],
    links: [],
  },
  {
    id: "rei",
    title: "R.E.I.",
    subtitle: "Answers questions about a codebase",
    role: "AI Engineer, Full-Stack Developer",
    story: [
      { label: "Problem", text: "Finding your way around an unfamiliar codebase takes time." },
      { label: "My part", text: "I built the repository parsing, semantic retrieval, context management and observability." },
      { label: "Key decision", text: "FAISS finds the relevant code before Gemini answers, so replies are based on the repository." },
      { label: "Outcome", text: "One workspace for exploring code and getting AI help with it." },
    ],
    stack: ["Next.js", "FastAPI", "Gemini", "FAISS"],
    links: [],
  },
  {
    id: "cornelia",
    title: "Cornelia Charms",
    subtitle: "An online store with AI built in",
    role: "Full-Stack Developer, AI Engineer",
    story: [
      { label: "Problem", text: "A small business selling handmade charms needed to reach and support customers online." },
      { label: "My part", text: "I built the storefront, backend services and analytics dashboards." },
      { label: "Key decision", text: "Gemini handles support, recommendations and searches in the shopper's own words." },
      { label: "Outcome", text: "One platform for selling, customer support and analytics." },
    ],
    stack: ["Next.js", "FastAPI", "Gemini", "Supabase"],
    links: [{ label: "Live site", href: "https://cornelia-charms.vercel.app/" }],
  },
];

export type SecondaryProject = {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  image?: string;
  links: ProjectLink[];
};

export const secondary: SecondaryProject[] = [
  {
    title: "SCC Detection Using ConvNeXT and CoAtNet",
    kind: "Undergraduate thesis",
    description:
      "Compares image models for detecting SCC in histopathology images, with stain normalization, cross-validation and Grad‑CAM heatmaps.",
    stack: ["PyTorch", "scikit-learn", "React"],
    image: "/images/Thesis.png",
    links: [{ label: "GitHub", href: "https://github.com/Avidrei/SCC_ML" }],
  },
  {
    title: "Student Enrollment Forecasting & Resource Allocation",
    kind: "Predictive analytics",
    description: "Forecasts enrollment trends and presents them in dashboards that support resource planning.",
    stack: ["Next.js", "PostgreSQL", "Docker", "Azure"],
    links: [],
  },
  {
    title: "S.M.I.L.E.",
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
