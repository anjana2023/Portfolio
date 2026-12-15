/**
 * Single source of truth. Edit this file only to change what the site says.
 * Empty strings are hidden in the UI, so nothing broken or fake ever renders.
 */
export type Tone = "red" | "amber" | "blue" | "violet" | "green";

export type Project = {
  id: string;
  title: string;
  genre: string;
  summary: string;
  details: string[];
  tags: string[];
  tone: Tone;
  images: string[];
  live: string;
  repo: string;
};

export const profile = {
  firstName: "Anjana",
  fullName: "Anjana P",
  role: "MERN Stack Developer / Frontend",
  location: "Dubai, UAE",
  years: "~3 years",
  tagline:
    "Frontend and MERN stack developer based in Dubai, building web applications with React, Next.js, TypeScript and Node.js.",
  /** Portrait for the opening screen and hero, and a square face crop. Both in /public. */
  photo: "/portrait.webp",
  avatar: "/avatar.webp",
  /** Put your PDF in /public and set e.g. "/resume.pdf". */
 resume: "/Anjana_P_Resume.pdf",
 phone: "+971 54 765 4749",
 email: "anjananjana8@gmail.com",
  linkedin: "https://www.linkedin.com/in/anjana-p-447534243/",
  github: "https://github.com/anjana2023",
};



export const projects: Project[] = [
  {
    id: "mica",
    title: "MICA",
    genre: "Enterprise · Intelligent Cost Analytics",
    summary:
      "Mahindra Intelligent Cost Analytics (MICA) is an enterprise product cost management platform designed to help users analyze, manage and understand product costing data through structured dashboards and data-driven workflows.",

    details: [
      "Enterprise Cost Analytics: Worked on an enterprise application focused on product cost analysis and management.",
      "Interactive Dashboards: Developed frontend interfaces to present cost-related information and business data in a structured and accessible format.",
      "Data Management: Implemented data-driven views and workflows for handling product cost information.",
      "Frontend Engineering: Built reusable and responsive UI components using Next.js, React and TypeScript.",
      "API Integration: Integrated frontend features with backend services developed using Golang.",
      "Database Integration: Worked with SQL-backed data and API responses to display and manage application information.",
      "User Experience: Focused on maintainable components, consistent UI patterns and smooth application interactions."
    ],

    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Golang",
      "SQL",
      "Enterprise SaaS"
    ],

    tone: "green",
    images: [],
    live: "",
    repo: "",
  },

  {
    id: "sailor",
    title: "Sailor",
    genre: "Enterprise SaaS · Multi-Cloud Management Platform",
    summary:
      "A multi-cloud management and orchestration platform designed to provide centralized visibility and management of cloud environments, infrastructure resources and operational workflows.",

    details: [
      "Multi-Cloud Management: Worked on a centralized platform for managing and interacting with resources across multiple cloud environments.",
      "Resource Management: Developed dashboard interfaces and workflows for managing infrastructure resources and their configurations.",
      "Cloud Orchestration: Contributed to cloud orchestration interfaces and operational workflows.",
      "Cost Management: Developed cost management dashboard features to present cloud usage and cost-related information.",
      "Marketplace: Worked on marketplace interfaces for browsing and managing available cloud-related offerings.",
      "Frontend Architecture: Built reusable and scalable UI components using React.js, Next.js and TypeScript.",
      "UI Development: Used Material UI to build consistent enterprise interfaces and responsive layouts.",
      "State Management: Used Zustand to manage application state and data flow across different modules.",
      "Backend Integration: Integrated frontend functionality with Golang-based backend services.",
      "Data Integration: Worked with MongoDB-backed application data through backend APIs."
    ],

    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Material UI",
      "Zustand",
      "Golang",
      "MongoDB",
      "Multi-Cloud"
    ],

    tone: "red",
    images: [
      "/projects/sailor/costMngnt.png",
      "/projects/sailor/basic.png",
      "/projects/sailor/marketplace.png",
    ],
    live: "",
    repo: "",
  },

  {
    id: "hr-agent",
    title: "HR Agent App",
    genre: "AI · Intelligent Recruitment Platform",
    summary:
      "An AI-powered recruitment and applicant tracking platform designed to streamline hiring workflows, candidate management and recruitment-related processes.",

    details: [
      "Recruitment Management: Developed frontend functionality for managing recruitment workflows and candidate information.",
      "Candidate Management: Built interfaces for viewing, organizing and managing candidate profiles and application details.",
      "AI-Assisted Recruitment: Contributed to interfaces for AI-powered candidate evaluation and recruitment assistance.",
      "Candidate Scoring: Worked on frontend workflows for presenting AI-generated candidate assessment and scoring information.",
      "Dashboard Development: Built structured dashboards and reusable components for recruitment-related activities.",
      "Frontend Architecture: Developed the application frontend using Next.js, React and TypeScript.",
      "API Integration: Connected frontend components with backend APIs developed using Node.js and Python-based services.",
      "Backend Integration: Worked with FastAPI services and MongoDB-backed application data."
    ],

    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "AI Integration"
    ],

    tone: "amber",
    images: [
      "/projects/hragent/1.png",
      "/projects/hragent/2.png",
      "/projects/hragent/3.png",
    ],
    live: "",
    repo: "",
  },

  {
    id: "bookinn",
    title: "BookInn",
    genre: "Full Stack · Hotel Booking Platform",
    summary:
      "A full-stack hotel booking application that connects customers with hotel owners through a role-based platform supporting hotel management, room discovery and booking workflows.",

    details: [
      "Multi-Role Architecture: Designed separate experiences for customers, hotel owners and administrators.",
      "Hotel Management: Implemented hotel owner functionality for managing hotel information and room listings.",
      "Hotel Discovery: Developed interfaces for browsing available hotels and exploring accommodation options.",
      "Booking Management: Implemented booking-related workflows for customers and hotel owners.",
      "Authentication: Integrated JWT-based authentication for secure user access.",
      "Role-Based Access Control: Implemented role-based permissions to manage access for customers, hotel owners and administrators.",
      "Payment Integration: Integrated Stripe payment functionality into the booking workflow.",
      "Real-Time Communication: Used Socket.IO for real-time application communication and updates.",
      "Backend Development: Built REST APIs using Node.js and Express.js.",
      "Database Management: Used MongoDB for storing user, hotel, room and booking-related data."
    ],

    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
      "Stripe",
      "Socket.IO"
    ],

    tone: "blue",
    images: [
      "/projects/bookinn/1.png",
      "/projects/bookinn/2.png",
      "/projects/bookinn/3.png",
    ],
    live: "",
    repo: "",
  },

  {
    id: "shoeky",
    title: "ShoeKy",
    genre: "Full Stack · E-Commerce Platform",
    summary:
      "A full-stack shoe e-commerce application featuring product discovery, shopping cart management, checkout and payment workflows, with dedicated functionality for managing products and orders.",

    details: [
      "E-Commerce Experience: Developed a complete online shopping experience focused on shoe products.",
      "Product Management: Implemented product listing and product detail interfaces for browsing available shoes.",
      "Shopping Cart: Developed cart functionality for managing selected products and quantities.",
      "Checkout Workflow: Implemented the customer checkout experience and order-related workflows.",
      "Payment Integration: Integrated payment functionality to support online purchases.",
      "Responsive UI: Built responsive interfaces using React.js and Tailwind CSS.",
      "Backend APIs: Developed REST APIs using Node.js and Express.js.",
      "Database Integration: Used MongoDB to manage product and application data.",
      "Application Architecture: Connected frontend components with backend services to support the complete shopping workflow."
    ],

    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
      "E-Commerce"
    ],

    tone: "violet",
    images: [
      "/projects/shoeky/2.png",
      "/projects/shoeky/1.png",
      "/projects/shoeky/3.png",
    ],
    live: "",
    repo: "",
  },
];



export const skillGroups = [
  { name: "Frontend", note: "Interfaces and the web platform", skills: ["React.js", "Next.js", "Material UI", "Tailwind CSS"] },
  { name: "Languages", note: "What I write every day", skills: ["JavaScript (ES6+)", "TypeScript"] },
  { name: "State", note: "Predictable data flow", skills: ["Redux Toolkit", "Zustand"] },
  { name: "Backend", note: "APIs and server logic", skills: ["Node.js", "Express.js", "FastAPI", "Strapi"] },
  { name: "Data & Tools", note: "Storage and shipping", skills: ["MongoDB", "PostgreSQL", "Docker"] },
];

export const seasons = [
  {
    id: "s1",
    label: "Season 1",
    title: "The Beginning",
    episodes: [{ title: "MERN Stack Training", meta: "Brototype", body: "Completed MERN stack training before joining the industry." }],
  },
  {
    id: "s2",
    label: "Season 2",
    title: "Building Real Products",
    episodes: [
      { title: "Software Engineer", meta: "Bootlabs, Bengaluru · Nov 2024 – Sep 2026", body: "Built web application interfaces with React." },
      { title: "Mobile Experiments", meta: "Bootlabs", body: "Built React Native proofs of concept." },
    ],
  },
  {
    id: "s3",
    label: "Season 3",
    title: "What's Next",
    episodes: [{ title: "Dubai, UAE", meta: "Open to opportunities", body: "Looking for frontend, React and MERN stack roles." }],
  },
];


export const topPicks: {
  title: string; kind: "Tool" | "Project"; note: string; blurb: string; tone: Tone;
  match?: string;
  projectId?: string;
}[] = [
  { title: "React.js", kind: "Tool", note: "Primary tool", tone: "blue", match: "React.js", blurb: "My go-to for component-based interfaces, from full-stack MERN apps to enterprise dashboards." },
  { title: "Next.js", kind: "Tool", note: "App framework", tone: "violet", match: "Next.js", blurb: "Routing, server rendering and APIs in one place. Behind my enterprise and SaaS work." },
  { title: "TypeScript", kind: "Tool", note: "Typed by default", tone: "amber", match: "TypeScript", blurb: "Safer refactors and clearer data shapes across large codebases." },
  { title: "Node.js", kind: "Tool", note: "Server side", tone: "green", match: "Node.js", blurb: "REST APIs, JWT authentication and role-based access for full-stack products." },
];