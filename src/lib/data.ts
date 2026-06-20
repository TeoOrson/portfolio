export const projects = [
  {
    id: 1,
    title: "SyllanceAI",
    description:
      "AI research platform that scores syllabus policies across 6 rhetorical dimensions — formality, clarity, strictness, affect, and more — then generates optimized rewrites using a dual-model validation architecture.",
    tags: ["React", "FastAPI", "Python", "Ollama", "Vite", "LLM"],
    gradient: "from-violet-600 to-purple-900",
    accent: "#8B5CF6",
    href: "https://syllance-ai.vercel.app/",
    featured: true,
  },
  {
    id: 2,
    title: "StudyBuddy",
    description:
      "AI-powered study assistant that takes your notes and helps you actually understand them — summarizes, simplifies, generates quizzes, and answers your questions directly.",
    tags: ["Python", "Streamlit", "OpenAI", "NLP"],
    gradient: "from-cyan-600 to-teal-900",
    accent: "#22D3EE",
    href: "#",
    featured: true,
  },
  {
    id: 3,
    title: "DA Monitor",
    description:
      "Real-time project watcher for DataAnnotation.tech. Polls for new work opportunities every 5 minutes and fires instant email and SMS alerts so you never miss a project.",
    tags: ["Next.js", "Vercel", "Upstash", "Resend", "Twilio"],
    gradient: "from-emerald-600 to-green-900",
    accent: "#10B981",
    href: "https://da-monitor.vercel.app/",
    featured: false,
  },
];

export const skills = {
  Frontend: [
    "React", "Next.js", "TypeScript", "Tailwind CSS",
    "Vite", "Framer Motion", "Three.js", "HTML/CSS",
  ],
  Backend: [
    "Python", "FastAPI", "Node.js", "PostgreSQL",
    "Redis", "Streamlit", "REST APIs", "Supabase",
  ],
  "AI / ML": [
    "Ollama", "OpenAI API", "Prompt Engineering",
    "LLM Pipelines", "NLP", "Multi-model Systems",
  ],
  Tools: [
    "Git", "Vercel", "GitHub", "Docker",
    "Figma", "Linear", "Postman",
  ],
};

export const skillColors: Record<string, string> = {
  Frontend: "#8B5CF6",
  Backend: "#F43F5E",
  "AI / ML": "#22D3EE",
  Tools: "#FBBF24",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/TeoOrson" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/teo-weaver/" },
  { label: "Email", href: "mailto:robear1353@gmail.com" },
];
