
export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  tech: string[];
  features: string[];
  images: string[];
  status: "demo" | "archived" | "live";
  liveUrl?: string;
  githubUrl?: string;
  category: "Backend" | "Full Stack" | "Frontend";
};

export const projects: Project[] = [
  // 1. Banking Operations Tracker
  {
    slug: "banking-operations-tracker",
    title: "Banking Operations Tracker",

    shortDesc:
      "A full-stack banking operations management platform designed to streamline bank migration workflows and team coordination.",

    description:
      "Designed and independently developed a centralized banking operations tracking platform to streamline internal banking website migration workflows. The application replaces fragmented Excel-based tracking processes with structured modules for employee management, role management, bank assignments, integration tracking, test case management, and QA status monitoring. Independently handled the application architecture, backend APIs, business logic, database design, frontend development, authentication, role-based access, deployment, and maintenance.",

    tech: [
      "C#",
      ".NET",
      "ASP.NET Core Web API",
      "React",
      "SQL Server",
      "Entity Framework Core"
    ],

    features: [
      "Employee and role management",
      "Centralized bank assignment tracking",
      "Bank integration status management",
      "Test case management",
      "QA status tracking",
      "Authentication and role-based access control",
      "Centralized operational workflow management"
    ],

    images: [
      "/projects/banking-tracker/bankingtracker1.png",
      "/projects/banking-tracker/bankingtracker2.png",
      "/projects/banking-tracker/bankingtracker3.png"
    ],

    status: "live",
    category: "Full Stack"
  },

  // 2. Photography Website
  {
    slug: "photography-website",
    title: "Photography Website",

    shortDesc:
      "A modern photography portfolio website built with Next.js and a headless CMS for dynamic content management.",

    description:
      "Developed a photography portfolio website to showcase photography collections, services, and studio information. Built using React, Next.js, and Tailwind CSS, with Hygraph serving as the headless CMS for managing website content dynamically. The project focuses on responsive design, content flexibility, and an engaging user experience.",

    tech: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Hygraph CMS",
      "GraphQL"
    ],

    features: [
      "Responsive photography portfolio",
      "Dynamic content management using Hygraph CMS",
      "Photography galleries and image showcases",
      "GraphQL integration for content retrieval",
      "Modern UI and smooth navigation"
    ],

    images: [
      "/projects/photography/project1.1.png",
      "/projects/photography/project1.2.png",
      "/projects/photography/project1.3.png"
    ],

    status: "live",
    liveUrl: "https://demo-photography-website.vercel.app",
    category: "Full Stack"
  },

  // 3. Wedding Invitation Website
  {
    slug: "wedding-invitation-website",
    title: "Wedding Invitation Website",

    shortDesc:
      "A personalized digital wedding invitation website featuring an elegant design and responsive layout.",

    description:
      "Developed a personalized wedding invitation website to provide an engaging digital experience for sharing wedding and engagement event information. The website focuses on visual presentation, responsive layouts, and an elegant user interface designed for different screen sizes.",

    tech: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "JavaScript"
    ],

    features: [
      "Personalized digital wedding invitation",
      "Responsive design for mobile and desktop",
      "Event information and invitation sections",
      "Custom visual styling and layout",
      "Easy sharing through a public website URL"
    ],

    images: [
      "/projects/wedding/wedding1.png",
      "/projects/wedding/wedding2.png",
    ],

    status: "live",
    liveUrl: "https://vineela-tharun.vercel.app/",
    category: "Frontend"
  },

  // 4. Organic Farm Website
  {
    slug: "organic-farm-website",
    title: "Organic Farm Website",

    shortDesc:
      "A responsive website concept for an organic farming business, built with Next.js and Tailwind CSS.",

    description:
      "Developed a modern organic farm website concept designed to showcase the business, its offerings, and product-related information. Built with React, Next.js, and Tailwind CSS, focusing on responsive layouts, clean presentation, and user-friendly navigation.",

    tech: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "JavaScript"
    ],

    features: [
      "Responsive website layout",
      "Organic farm business presentation",
      "Product and service information sections",
      "Modern frontend interface",
      "Mobile-friendly navigation"
    ],

    images: [
      "/projects/organic-farm/organicfarm1.png"
    ],

    status: "live",
    liveUrl: "https://organicfarm-five.vercel.app/",
    category: "Frontend"
  }
];
