// Site content. Most of this came from the v1 site at ~/Olumuyiwa/my-website.
// TODO: replace the placeholder email and deployment URL before shipping.

export type NavItem = { label: string; href: string };
export type SocialLink = { label: string; href: string; handle?: string };
export type Project = {
  title: string;
  description: string;
  tags: string[];
  year?: string;
  liveUrl?: string;
  sourceUrl?: string;
};
export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  points: string[];
  tools?: string[];
};
export type SkillGroup = { title: string; items: string[] };

export const site = {
  name: "Olumuyiwa Akintade",
  initials: "OA",
  role: "Frontend Engineer",
  location: "Lagos, Nigeria",
  email: "olumuyiwaakintade@gmail.com",
  url: "https://www.akintadeolumuyiwa.dev",
  availability: "Available for new opportunities",
  hero: {
    lineOne: "I build optimized,",
    lineTwo: "user-focused web",
    lineThree: "experiences.",
    summary:
      "Frontend engineer specializing in the React ecosystem. I build responsive, high-performance applications that balance technical excellence with outstanding user experiences.",
    card: {
      currently: "Building at Seerbit",
      focus: "Fintech & performance",
      stack: ["React", "Next.js", "TypeScript"],
    },
  },
  about: {
    description: "A little about me, what I do, and what I care about.",
    paragraphs: [
      "Hi there! I'm Olumuyiwa, and I like building things. I'm a frontend engineer who cares about accessible, fast interfaces and the small details that make a product feel considered. I work best where design and engineering meet — turning messy ideas into clean, scalable code.",
      "Right now, I'm a Frontend/Product Engineer at Seerbit, building payment infrastructure and merchant tools across Africa. Most of my time goes into checkout flows, payout workflows, and dashboards — keeping the state reliable and the experience simple.",
    ],
    spareTime: {
      lead: "Away from work, you'll usually find me digging through documentation for fun, sketching out side projects, or writing about what I've learned. I'm also curious about green energy, AI in everyday products, and occasionally running around Hyrule searching for ",
      seeds: "Korok seeds",
    },
    principles: [
      {
        title: "API enthusiast",
        description:
          "Deeply experienced with REST APIs and OpenAPI specs. Built robust API references powered by Redoc.",
      },
      {
        title: "Performance & accessibility",
        description:
          "Obsessed with web performance and accessibility. Always pushing for faster, more inclusive experiences.",
      },
      {
        title: "Technical writing",
        description:
          "Skilled in technical documentation and communication, and happy sharing what I learn along the way.",
      },
      {
        title: "AI integration",
        description:
          "Excited about integrating AI into web apps to create smarter, more dynamic user experiences.",
      },
      {
        title: "Green energy advocate",
        description:
          "Passionate about the green energy sector and eager to explore its intersection with tech in the future.",
      },
      {
        title: "Fintech explorer",
        description:
          "Currently building in fintech, but always curious about new domains and challenges.",
      },
    ],
  },
  contact: {
    heading: "Let's build something good.",
    description:
      "Interested in working together or just want to say hi? Reach out via email or socials — I'd love to hear from you.",
  },
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  // When the blog is ready: { label: "Writing", href: "/blog" },
];

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Akintademuyiwa24",
    handle: "@Akintademuyiwa24",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akintadeolumuyiwa/",
    handle: "in/akintadeolumuyiwa",
  },
];

export const projects: Project[] = [
  {
    title: "XchangeLite",
    description:
      "A modern currency exchange and conversion app with live rates. Instantly convert between currencies with real-time data and a clean, intuitive interface.",
    tags: [
      "TypeScript",
      "React",
      "Next.js",
      "REST API",
      "RTK Query",
      "Tailwind CSS",
      "Unit Testing",
    ],
    liveUrl: "https://conversion-lite.vercel.app/",
    sourceUrl: "https://github.com/Akintademuyiwa24/conversion-lite",
  },
  {
    title: "Movie Search App",
    description:
      "Search and discover movies, browse popular titles, and view detailed information about each film.",
    tags: ["React", "OMDB API", "CSS"],
    liveUrl: "https://search4movie-app.netlify.app/",
    sourceUrl: "https://github.com/Akintademuyiwa24/movie-app",
  },
  {
    title: "Smart Ecommerce",
    description:
      "A feature-rich e-commerce platform with product listings, shopping cart functionality, and user authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://ligthstore.netlify.app/",
    sourceUrl: "https://github.com/Akintademuyiwa24/shopping-app",
  },
];

export const experience: Experience[] = [
  {
    role: "Frontend / Product Engineer",
    company: "Seerbit",
    companyUrl: "https://www.seerbit.com",
    period: "2025 — Present",
    points: [
      "Deliver high-quality, robust production code for a diverse array of projects for clients.",
      "Contributed extensively to the maintenance and development of public-facing React, React-Native, Swift, Python SDKs for embedding payment-gateway into web applications",
      "Writing unit tests for key codebases to improve accessibility and reliability, and implementing GitHub Actions to automate testing.",
      "Collaborate with designers, project managers, and other engineers to transform creative concepts into production realities for clients and stakeholders",
      "Carrying out research to support feature implementation and collaborating with other teams to build clean, responsive user experiences.",
    ],
    tools: [
      "JavaScript",
      "TypeScript",
      "React",
      "Redux",
      "Tailwind CSS",
      "Next.js",
      "Webflow",
      "Jest",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Thels Impact Consulting",
    period: "2023 — 2024",
    points: [
      "Contributed to the development and styling of responsive web platforms and internal tools aimed at transforming higher education in Africa.",
      "Collaborated with cross-functional teams to build and refine user interfaces for research and innovation-focused websites and dashboards.",
      "Translated design specs into functional, scalable components while supporting UI consistency across education-tech projects.",
    ],
    tools: ["JavaScript", "React", "Tailwind CSS"],
  },
  {
    role: "Freelance Developer",
    company: "Self-employed",
    period: "2020 — 2022",
    points: [
      "Developed, maintained, and shipped production code for client websites using HTML, CSS, Sass, JavaScript, and jQuery.",
      "Designed and shipped websites for small teams, handling everything from discovery to deployment.",
    ],
    tools: ["HTML", "CSS", "Sass", "JavaScript", "jQuery"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C"],
  },
  {
    title: "Frameworks",
    items: ["React", "React Native", "Next.js", "Django", "Express", "Webflow"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Jira", "Confluence", "VS Code", "Postman"],
  },
  {
    title: "APIs & Testing",
    items: [
      "REST APIs",
      "Redux",
      "TanStack Query",
      "RTK Query",
      "Jest",
      "Redoc",
    ],
  },
];
