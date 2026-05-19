export type Project = {
  slug: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "jubotara-news",
    title: "Jubotara News",
    category: "Full Stack News Platform",
    featured: true,
    description:
      "Modern scalable news platform with optimized content delivery and CMS-driven architecture.",

    overview:
      "A high-performance news platform designed to handle dynamic content, editorial workflows, and fast global delivery.",

    problem:
      "Traditional news portals suffer from slow load times, poor scalability, and weak content management systems.",

    solution:
      "Built a headless architecture using Next.js with optimized API routes, caching strategies, and modular UI system.",

    outcome:
      "Improved performance, scalable content delivery, and clean editorial workflow system.",

    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind", "Node.js"],

    liveUrl: "https://jubotaranews.com",
    githubUrl: "#",
  },

  {
    slug: "developer-portfolio",
    title: "Developer Portfolio System",
    category: "Frontend Experience",
    featured: false,
    description:
      "Cinematic portfolio with motion system and reusable UI architecture.",

    overview:
      "A highly interactive developer portfolio designed to demonstrate modern UI engineering skills.",

    problem:
      "Most portfolios are static, boring, and fail to communicate engineering depth.",

    solution:
      "Built a motion-driven UI system with reusable animation architecture and scalable component structure.",

    outcome:
      "Premium cinematic user experience with strong visual hierarchy and storytelling flow.",

    tech: ["Next.js", "Framer Motion", "Tailwind"],

    liveUrl: "#",
    githubUrl: "#",
  },
  {
    slug: "e-commerce-platform",
    title: "E-Commerce Platform",
    category: "Full Stack E-Commerce",
    featured: false,
    description:
      "Scalable e-commerce platform with optimized performance and modular architecture.",
    overview:
      "A full-featured e-commerce platform designed to handle high traffic, dynamic content, and seamless user experience.",
    problem:
      "Existing e-commerce solutions often lack scalability, performance optimization, and a seamless user experience.",
    solution:
      "Built a modular e-commerce platform with optimized API integrations, caching strategies, and a responsive UI.",
    outcome:
      "Improved user engagement, faster load times, and a more intuitive shopping experience.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "Node.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    slug: "campus-connect",
    title: "Campus Connect",
    category: "Full Stack Social Platform",
    featured: false,
    description:
      "A social platform for university students to connect, share resources, and collaborate on projects.",
    overview:
      "A community-driven social platform designed to foster collaboration and resource sharing among university students.",
    problem:
      "Most social platforms are not tailored to the unique needs of university students, leading to fragmented communication and resource sharing.",
    solution:
      "Built a feature-rich social platform with real-time messaging, resource sharing, and project collaboration tools.",
    outcome:
      "Enhanced student engagement, improved communication, and streamlined resource sharing.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind", "Node.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
];
