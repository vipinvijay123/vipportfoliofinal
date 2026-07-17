// All content here is sourced directly from Vipin's resume.
// Projects without verified details are explicitly marked "In Progress"
// rather than filled in with invented copy — see README for the two
// entries (EcoMap Nexus, Job Automation System) that need real content.

export const profile = {
  name: "Vipin Vijay",
  role: "Information Technology Undergraduate",
  location: "Chennai, India",
  phone: "+91 6382412388",
  email: "vipinvijayeec@gmail.com",
  github: "https://github.com/vipinvijay123",
  linkedin: "https://www.linkedin.com/in/vipin-vijay-15630033b/",
  summary:
    "Motivated Information Technology undergraduate with strong fundamentals in Java, Python, and web development. Demonstrated ability to design and deliver end-to-end software solutions through hackathons and academic projects. Skilled in OOP, problem-solving, and cross-functional collaboration — eager to contribute and grow as a software engineering intern.",
};

export const stats = [
  { label: "Hackathons", value: "3+" },
  { label: "Certifications", value: "7" },
  { label: "CGPA", value: "7.83" },
  { label: "Years in B.Tech IT", value: "2024–2028" },
];

export const education = [
  {
    degree: "B.Tech — Information Technology",
    period: "2024 – 2028",
    detail: "CGPA: 7.83 / 10",
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    org: "Green Intern (Virtual)",
    period: "Feb 2026 – Present",
    points: [
      "Collaborated with a virtual cross-functional team to coordinate sustainability-focused digital projects, managing documentation, task tracking, and progress reporting.",
      "Strengthened professional communication and organizational skills by supporting program operations, contributing to awareness campaigns, and delivering structured reports.",
    ],
  },
  {
    role: "Team Leader — SIH Internal Hackathon",
    org: "Smart India Hackathon (Internal)",
    period: "2024",
    points: [
      "Led a 5-member team in architecting a telemedicine solution targeting rural healthcare access in Nabha; oversaw ideation, task allocation, and prototype delivery.",
      "Secured a position among the Top 50 teams in the internal selection round.",
    ],
  },
  {
    role: "Associate Operations Coordinator",
    org: "Dept. Social Responsibility Club",
    period: "2024 – Present",
    points: [
      "Planned and executed departmental social responsibility events, coordinating logistics, communication, and volunteer engagement across multiple initiatives.",
    ],
  },
];

export const skills = {
  Programming: ["Java", "Python", "C"],
  Web: ["HTML5", "CSS3"],
  Tools: ["Git", "GitHub", "VS Code", "Figma", "Tableau"],
  "Core Concepts": [
    "Object-Oriented Programming",
    "Data Structures",
    "Problem Solving",
    "Team Collaboration",
  ],
};

export const certifications = [
  {
    title: "Apply AI: Analyze Customer Reviews",
    issuer: "Cisco Networking Academy",
  },
  { title: "AI Agents with MongoDB", issuer: "MongoDB University" },
  { title: "RAG with MongoDB", issuer: "MongoDB University" },
  { title: "Vector Search Fundamentals", issuer: "MongoDB University" },
  { title: "AI Data Strategy with MongoDB", issuer: "MongoDB University" },
  { title: "MongoDB Basics for Students", issuer: "MongoDB University" },
  {
    title: "Learning Programming with Java – An Interactive Way",
    issuer: "Virtual Program",
    period: "Sep – Oct 2025",
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status: "Complete" | "In Progress";
  period?: string;
  context?: string;
  stack: string[];
  overview: string;
  problem?: string;
  goal?: string;
  features?: string[];
  architecture?: string;
  challenges?: string;
  learned?: string;
  future?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ecommerce-simulator",
    title: "E-Commerce Simulator",
    tagline: "Console-based shopping cart engine built in core Java",
    status: "Complete",
    period: "Jul – Nov 2025",
    context: "Unstop Tutedude Hackathon",
    stack: ["Java", "OOP", "Collections Framework", "File I/O"],
    overview:
      "A console-based shopping cart application simulating real-world e-commerce workflows, built to demonstrate inheritance, interfaces, and exception handling in a practical setting.",
    problem:
      "Model the core mechanics of an online store — catalogue browsing, cart management, checkout, and order history — without a UI layer, focusing entirely on sound object-oriented design.",
    goal:
      "Engineer a modular Java application that applies inheritance, interfaces, and exception handling to simulate an end-to-end shopping workflow.",
    features: [
      "Dynamic product catalogue and cart management via the Java Collections Framework",
      "Persistent order history using file I/O",
      "Automated invoice generation with accurate tax and total computation",
      "Human-readable receipts generated per transaction",
    ],
    architecture:
      "Modular class hierarchy separating catalogue, cart, order, and invoicing concerns, with custom exception types for invalid cart operations and file-backed persistence for order history.",
    challenges:
      "Keeping the catalogue, cart, and order-history modules decoupled while still sharing a consistent data model across file I/O boundaries.",
    learned:
      "Practical experience applying inheritance and interfaces to a non-trivial workflow, and structuring exception handling around real user-facing failure states rather than generic try/catch blocks.",
    future: "Add a persistence layer backed by a real database and a basic REST API in front of the existing domain logic.",
    github: "https://github.com/vipinvijay123",
  },
  {
    slug: "street-food-connect",
    title: "Street Food Connect",
    tagline: "Connecting street food vendors with verified ingredient suppliers",
    status: "Complete",
    period: "Jul – Aug 2025",
    context: "Unstop Tutedude Web Development Hackathon",
    stack: ["HTML", "CSS", "Responsive Design"],
    overview:
      "A responsive frontend platform connecting street food vendors with verified ingredient suppliers, addressing last-mile supply-chain gaps in the informal food economy.",
    problem:
      "Street vendors often lack reliable, transparent access to ingredient suppliers, resulting in inconsistent pricing and supply-chain friction.",
    goal:
      "Design a user-centric ordering workflow that improves supplier discovery and enables fair, transparent pricing for vendors within a hackathon timeframe.",
    features: [
      "Vendor-facing supplier discovery flow",
      "Clean, responsive UI components built for low-bandwidth, mobile-first use",
      "Transparent pricing presentation to reduce information asymmetry",
    ],
    architecture:
      "Static responsive frontend built with semantic HTML and modular CSS, structured for rapid iteration under hackathon time constraints.",
    challenges: "Delivering a coherent, usable ordering flow with clean UI within a tight hackathon window.",
    learned: "Rapid prototyping under real time pressure, and designing for a genuinely underserved, non-technical user base.",
    future: "Wire the static prototype up to a real backend and supplier verification system.",
    github: "https://github.com/vipinvijay123",
  },
  {
    slug: "telemedicine-rural-health",
    title: "Telemedicine Access Platform",
    tagline: "A rural telehealth concept built for Smart India Hackathon",
    status: "In Progress",
    period: "2024",
    context: "Smart India Hackathon — Internal Selection Round",
    stack: ["System Design", "Team Leadership"],
    overview:
      "As team leader of a 5-member team, architected a telemedicine solution aimed at improving rural healthcare access in Nabha — from ideation through task allocation and prototype delivery.",
    problem:
      "Rural communities in Nabha face significant barriers to timely healthcare access.",
    goal:
      "Lead a team through ideation, architecture, and prototype delivery for a telemedicine solution addressing that gap.",
    features: [
      "Team-led ideation and system architecture",
      "Task allocation across a 5-member team",
      "Prototype delivered for internal selection round",
    ],
    challenges: "Coordinating scope, architecture decisions, and delivery timeline across a full team under competition constraints.",
    learned: "Leadership, task delegation, and system-level thinking under real deadline pressure — the team placed in the Top 50 of the internal round.",
    future: "Full case study and prototype write-up in progress.",
  },
  {
    slug: "ecomap-nexus",
    title: "EcoMap Nexus",
    tagline: "Details coming soon",
    status: "In Progress",
    stack: [],
    overview:
      "Full project write-up in progress — check back soon, or reach out directly for details.",
  },
  {
    slug: "job-automation-system",
    title: "Job Automation System",
    tagline: "Details coming soon",
    status: "In Progress",
    stack: [],
    overview:
      "Full project write-up in progress — check back soon, or reach out directly for details.",
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    tagline: "This site — built with Next.js, GSAP, and Framer Motion",
    status: "Complete",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Three.js"],
    overview:
      "The site you're on now — a component-driven Next.js application with a custom design system, scroll-triggered motion, and a working contact pipeline.",
    features: [
      "Custom glassmorphic design system",
      "GSAP + Framer Motion scroll and hover choreography",
      "Accessible, responsive layout from mobile through ultra-wide",
      "Validated contact form wired to a real email pipeline",
    ],
    github: "https://github.com/vipinvijay123",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible interfaces with clean, component-based architecture.",
  },
  {
    title: "UI/UX Design",
    description: "Wireframing and prototyping user-centric flows in Figma before a line of code is written.",
  },
  {
    title: "Responsive Websites",
    description: "Layouts that hold up cleanly from mobile through ultra-wide, with no horizontal scroll or breakage.",
  },
  {
    title: "Landing Pages",
    description: "Focused, conversion-minded single pages for products, events, or personal brands.",
  },
  {
    title: "Dashboards",
    description: "Data-dense interfaces that stay legible — built with an eye for structure over decoration.",
  },
  {
    title: "Portfolio Websites",
    description: "Personal sites that read as a considered body of work, not a template with a name swapped in.",
  },
];
