// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO CONFIG — edit this file to update all content across the site
// ─────────────────────────────────────────────────────────────────────────────

export const PERSONAL = {
  name: "Peyush Sharma",
  firstName: "Peyush",
  lastName: "Sharma",
  role: "Software Engineer",
  subrole: "Full Stack Developer",
  tagline: "Building Beyond Earth",
  email: "peyushpandit3305@gmail.com",
  phone: "+91 9906392379",
  location: "Ghaziabad, India",
  // Drop your resume PDF into /public/ and set the filename here
  resumeFile: "/resume.pdf",
  about: `I'm a software engineer who sees code the way an astronaut sees the cosmos — 
  vast, full of unknown territories waiting to be charted. Currently pursuing B.Tech 
  in Computer Science at ABES Engineering College, I craft scalable systems and ship 
  solutions that endure the gravitational pull of complexity. From architecting CI/CD 
  pipelines that launch like rockets to building media processing systems that transcend 
  bandwidth limits — I engineer with precision, curiosity, and an obsession for clean 
  orbits. Competitive programming is my training ground; every problem a new galaxy to navigate.`,
};

export const SOCIALS = {
  github:   "https://github.com/peyushxcode",
  linkedin: "https://linkedin.com/in/peyushxcode",
  leetcode: "https://leetcode.com/peyushomenio",
  codechef: "https://codechef.com/users/peyushomenio",
  email:    `mailto:peyushpandit3305@gmail.com`,
  twitter:  "#", // optional — add your handle
};

export const TYPEWRITER_TEXTS = [
  "Building Beyond Earth",
  "Code. Create. Conquer.",
  "Engineering Digital Universes",
  "Lost in Space, Found in Code",
  "Exploring Infinite Possibilities",
];

export const STATS = [
  { label: "LeetCode Problems", value: "500+" },
  { label: "Knight Rating",     value: "1900+" },
  { label: "CodeChef Stars",    value: "2 ★" },
  { label: "Contests",          value: "50+" },
];

export const ABOUT_CARDS = [
  {
    icon: "⚡",
    title: "Performance Engineering",
    desc:  "Building systems that scale horizontally and degrade gracefully under orbital-level loads.",
  },
  {
    icon: "🛸",
    title: "Full-Stack Exploration",
    desc:  "From client-side React interfaces to distributed backend architectures — I navigate the full stack.",
  },
  {
    icon: "🌌",
    title: "DevOps & Automation",
    desc:  "Automated pipelines, containerized deployments, and infrastructure that launches itself.",
  },
  {
    icon: "🧮",
    title: "Algorithms & CP",
    desc:  "LeetCode Knight (1900+). I sharpen my mind on hard problems the way astronauts train for EVA.",
  },
];

export const ABOUT_INFO = [
  { label: "Education", value: "B.Tech CSE, ABES" },
  { label: "CGPA",      value: "8.51 / 10"        },
  { label: "Status",    value: "2nd Year"          },
  { label: "Location",  value: "Ghaziabad, IN"     },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────

export const SKILL_CATEGORIES = {
  Languages: "#00d9ff",
  Frontend:  "#a855f7",
  Backend:   "#10b981",
  Database:  "#f59e0b",
  DevOps:    "#f97316",
  Tools:     "#3b82f6",
};

export const SKILLS = [
  { name: "C",          category: "Languages", level: 85 },
  { name: "C++",        category: "Languages", level: 90 },
  { name: "JavaScript", category: "Languages", level: 92 },
  { name: "Go",         category: "Languages", level: 70 },
  { name: "React.js",   category: "Frontend",  level: 88 },
  { name: "Node.js",    category: "Backend",   level: 90 },
  { name: "Express.js", category: "Backend",   level: 88 },
  { name: "MongoDB",    category: "Database",  level: 82 },
  { name: "Redis",      category: "Database",  level: 75 },
  { name: "Docker",     category: "DevOps",    level: 80 },
  { name: "Jenkins",    category: "DevOps",    level: 72 },
  { name: "Git",        category: "Tools",     level: 92 },
  { name: "GitHub",     category: "Tools",     level: 92 },
];

export const CS_FUNDAMENTALS = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "DBMS",
  "Computer Networks",
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const PROJECTS = [
  {
    title:       "YelpCamp",
    status:      "Live",
    icon:        "🏕️",
    color:       "#00d9ff",
    tech:        ["Node.js", "Express", "MongoDB", "EJS", "Cloudinary", "MapTiler"],
    description: "Full-stack campground listing platform with secure authentication via Passport.js, interactive geolocation maps, Cloudinary image uploads, and a complete review & rating system. Secured with Helmet, Joi validation, and MongoDB sanitization.",
    github:      "https://github.com/Peyushxcode/yelpCamp",
    demo:        "https://yelpcamp-7u74.onrender.com/",
    featured:    true,
  },
  {
    title:       "CI/CD Automation Pipeline",
    status:      "Complete",
    icon:        "🚀",
    color:       "#a855f7",
    tech:        ["Node.js", "Docker", "Jenkins"],
    description: "Automated CI/CD pipeline for a Node.js application using Jenkins for build, test, and deployment. Dockerized for consistent dev/prod environments. Git-based triggers eliminate all manual deployment intervention.",
    github:      "https://github.com/Peyushxcode/mini-devops-app",
    demo:        "https://github.com/Peyushxcode/mini-devops-app",
    featured:    false,
  },
  {
    title:       "Media Processing Pipeline",
    status:      "WIP",
    icon:        "🎬",
    color:       "#f97316",
    tech:        ["Node.js", "Sharp", "FFmpeg", "BullMQ", "Redis"],
    description: "Scalable media pipeline with queue-based architecture using BullMQ + Redis. Handles image compression, format conversion, video transcoding, HLS streaming, and distributed thumbnail generation.",
    github:      "https://github.com/Peyushxcode/video-processing-pipeline",
    demo:        "https://github.com/Peyushxcode/video-processing-pipeline",
    featured:    false,
  },
];

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────

export const ACHIEVEMENTS = [
  { title: "LeetCode Knight", detail: "Rating 1900+",                           icon: "⚔️", color: "#f59e0b" },
  { title: "CodeChef 2★",     detail: "Competitive Rating",                     icon: "🌟", color: "#ef4444" },
  { title: "NDA 151",         detail: "Recommended — Allahabad Board",           icon: "🎖️", color: "#3b82f6" },
  { title: "Runner-Up",       detail: "Convoke CP Contest, University of Delhi", icon: "🥈", color: "#8b5cf6" },
  { title: "GATE 2026",       detail: "Qualified",                               icon: "📜", color: "#10b981" },
];

// ─── TIMELINE ────────────────────────────────────────────────────────────────

export const TIMELINE = [
  {
    year:   "2022",
    title:  "Class XII — 97.6%",
    detail: "Lilawati Convent School, Bulandshahr. Topped CBSE boards with a near-perfect score.",
    icon:   "🎓",
  },
  {
    year:   "2023",
    title:  "B.Tech CSE Begins",
    detail: "Joined ABES Engineering College, Ghaziabad. Currently maintaining CGPA of 8.51.",
    icon:   "🏫",
  },
  {
    year:   "2023",
    title:  "NDA Recommendation",
    detail: "Recommended for NDA 151 (Indian Army) — proof of discipline beyond the IDE.",
    icon:   "🎖️",
  },
  {
    year:   "2024",
    title:  "Competitive Programming",
    detail: "Started grinding LeetCode and CodeChef. Fell in love with algorithms and problem solving.",
    icon:   "💻",
  },
  
  {
    year:   "2024",
    title:  "First Major Project",
    detail: "Built YelpCamp — production-grade full-stack platform with maps, auth, and cloud storage.",
    icon:   "🚀",
  },
  {
    year:   "2025",
    title:  "DevOps Dive",
    detail: "Built CI/CD automation pipeline with Jenkins & Docker. Started deep-diving into distributed systems.",
    icon:   "⚙️",
  },
  {
    year:   "2025",
    title:  "GATE 2026 Qualified",
    detail: "Cracked GATE while juggling live projects and competitive programming contests.",
    icon:   "📜",
  },
  {
    year:   "2026",
    title:  "LeetCode Knight + Runner-Up",
    detail: "Achieved Knight rating (1900+) and Runner-Up at University of Delhi Convoke CP Contest.",
    icon:   "⚔️",
  },
];
