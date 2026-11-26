// All portfolio content lives here so sections stay simple to update.

export const profile = {
  name: "Shivnilay Srivastav",
  shortName: "Shivnilay",
  title: "Software Engineer — Full-Stack Developer",
  location: "Noida, India",
  phone: "+91 7052211516",
  phoneHref: "tel:+917052211516",
  email: "shivnilaysrivastav@gmail.com",
  photo: "/images/banner-img-01.png",
  logo: "/images/img_01.jpg",
  // Replace with the latest resume link whenever the PDF changes.
  resumeUrl:
    "https://drive.google.com/file/d/19gSY7147Pb77MsTubdQOxxEzThxD7FLE/view?usp=sharing",
  roles: [
    "Full-Stack Developer.",
    "Software Engineer.",
    "React & Next.js Developer.",
    "Node.js Developer.",
  ],
  summary:
    "Software Engineer with 3+ years of experience building production web apps and SaaS products. At Fenebris I’ve shipped 4 live products — SnakTap, Menu Library, PickBrew and Fenebris US — building admin and merchant dashboards, AI-powered menu tools, dine-in and delivery apps, REST APIs and payment flows with React.js, Next.js, TypeScript, Node.js and MongoDB.",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shivnilay1516/", icon: "linkedin" },
    { label: "GitHub", url: "https://github.com/Shiv1516", icon: "github" },
    { label: "Instagram", url: "https://www.instagram.com/_shivnilay_srivastav_/", icon: "instagram" },
    { label: "X (Twitter)", url: "https://x.com/shivnilay", icon: "x" },
  ],
};

export const stats = [
  { value: "3+", label: "Years of experience" },
  { value: "15+", label: "Web apps delivered" },
  { value: "4", label: "Live SaaS products" },
  { value: "3", label: "Companies" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const expertise = [
  {
    icon: "FaLayerGroup",
    title: "Full-Stack Development",
    text: "Production web apps and SaaS dashboards end-to-end — React, Next.js, Angular and Remix on the front, Node.js, Express and REST/GraphQL APIs on the back.",
  },
  {
    icon: "FaRobot",
    title: "AI Integration",
    text: "AI agents and features inside dashboards — Claude, OpenAI and other AI APIs wired in with secure key management and product-specific workflows.",
  },
  {
    icon: "FaShieldHalved",
    title: "Security",
    text: "Authentication and role-based authorization, encryption and decryption of sensitive data, and secure API design.",
  },
  {
    icon: "FaCloud",
    title: "Cloud & Deployment",
    text: "Shipping to production on Vercel, Netlify, AWS and Coolify with Git-based workflows and ongoing production support.",
  },
];

export const skillCategories = [
  { id: "frontend", label: "Frontend & UI" },
  { id: "backend", label: "Backend & APIs" },
  { id: "database", label: "Databases" },
  { id: "security", label: "Security" },
  { id: "ai", label: "AI Integration" },
  { id: "cloud", label: "Cloud & DevOps" },
];

// icon = react-icons export name (see components/Icons.js); color = brand colour used on hover.
export const skills = [
  { name: "React.js", cat: "frontend", icon: "SiReact", color: "#149eca" },
  { name: "Next.js", cat: "frontend", icon: "SiNextdotjs", color: "#000000" },
  { name: "Angular", cat: "frontend", icon: "SiAngular", color: "#dd0031" },
  { name: "Remix", cat: "frontend", icon: "SiRemix", color: "#121212" },
  { name: "JavaScript", cat: "frontend", icon: "SiJavascript", color: "#e0b700" },
  { name: "TypeScript", cat: "frontend", icon: "SiTypescript", color: "#3178c6" },
  { name: "HTML5", cat: "frontend", icon: "SiHtml5", color: "#e34f26" },
  { name: "CSS3", cat: "frontend", icon: "SiCss3", color: "#1572b6" },
  { name: "Redux", cat: "frontend", icon: "SiRedux", color: "#764abc" },
  { name: "Tailwind CSS", cat: "frontend", icon: "SiTailwindcss", color: "#06b6d4" },
  { name: "Material UI", cat: "frontend", icon: "SiMui", color: "#007fff" },
  { name: "Material Icons", cat: "frontend", icon: "SiMaterialdesignicons", color: "#2196f3" },
  { name: "Framer Motion", cat: "frontend", icon: "SiFramer", color: "#0055ff" },
  { name: "UI Development", cat: "frontend", icon: "FaWandMagicSparkles", color: "#f9004d" },
  { name: "Responsive Design", cat: "frontend", icon: "FaMobileScreen", color: "#f9004d" },

  { name: "Node.js", cat: "backend", icon: "SiNodedotjs", color: "#5fa04e" },
  { name: "Express.js", cat: "backend", icon: "SiExpress", color: "#000000" },
  { name: "REST APIs", cat: "backend", icon: "FaServer", color: "#f9004d" },
  { name: "GraphQL", cat: "backend", icon: "SiGraphql", color: "#e10098" },
  { name: "Prisma ORM", cat: "backend", icon: "SiPrisma", color: "#2d3748" },
  { name: "Postman", cat: "backend", icon: "SiPostman", color: "#ff6c37" },
  { name: "Square POS & Payments", cat: "backend", icon: "SiSquare", color: "#3e4348" },
  { name: "Third-Party Integrations", cat: "backend", icon: "FaPlug", color: "#f9004d" },

  { name: "MongoDB", cat: "database", icon: "SiMongodb", color: "#47a248" },
  { name: "PostgreSQL", cat: "database", icon: "SiPostgresql", color: "#4169e1" },
  { name: "Data Modeling", cat: "database", icon: "FaDatabase", color: "#f9004d" },

  { name: "Authentication (JWT / OAuth)", cat: "security", icon: "SiJsonwebtokens", color: "#d63aff" },
  { name: "Authorization & RBAC", cat: "security", icon: "FaUserShield", color: "#f9004d" },
  { name: "Encryption & Decryption", cat: "security", icon: "FaLock", color: "#f9004d" },
  { name: "Secure API Design", cat: "security", icon: "FaShieldHalved", color: "#f9004d" },
  { name: "API Key Management", cat: "security", icon: "FaKey", color: "#f9004d" },

  { name: "Claude API", cat: "ai", icon: "SiClaude", color: "#d97757" },
  { name: "Anthropic SDK", cat: "ai", icon: "SiAnthropic", color: "#191919" },
  { name: "OpenAI API", cat: "ai", icon: "SiOpenai", color: "#10a37f" },
  { name: "AI Agents in Dashboards", cat: "ai", icon: "FaRobot", color: "#f9004d" },
  { name: "AI Workflows & Prompting", cat: "ai", icon: "FaBrain", color: "#f9004d" },
  { name: "GitHub Copilot", cat: "ai", icon: "SiGithubcopilot", color: "#000000" },

  { name: "Vercel", cat: "cloud", icon: "SiVercel", color: "#000000" },
  { name: "Netlify", cat: "cloud", icon: "SiNetlify", color: "#00a3a3" },
  { name: "AWS", cat: "cloud", icon: "SiAmazonwebservices", color: "#ff9900" },
  { name: "Coolify", cat: "cloud", icon: "FaCloud", color: "#6b16ed" },
  { name: "Git", cat: "cloud", icon: "SiGit", color: "#f05032" },
  { name: "GitHub", cat: "cloud", icon: "SiGithub", color: "#181717" },
];

export const experience = [
  {
    company: "Fenebris India Pvt. Ltd.",
    url: "https://fenebrisindia.com",
    role: "Software Engineer",
    period: "Jan 2026 – Present",
    location: "Noida, India",
    points: [
      "Build and ship 4 live SaaS products end-to-end with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and PostgreSQL.",
      "SnakTap (snaktap.com) — AI-waiter restaurant platform: built the Admin and Merchant dashboards, the Dine-In web app and the Delivery Partner web app, plus AI-powered conversational ordering.",
      "Menu Library (library.fenebris.in) — AI bulk-menu product that analyses an uploaded merchant menu, maps it to a central dish catalog and syncs it into SnakTap, cutting restaurant onboarding to minutes.",
      "PickBrew (pickbrew.com) — coffee-shop ordering platform: built the Admin and Merchant dashboards, Dine-In ordering and Delivery Partner web app with Square POS integration.",
      "Fenebris US (fenebris.us) — lead-generation product for US home-service contractors: built the complete Admin Dashboard and Service Provider Dashboard.",
      "Own features from API design to production: REST APIs, authentication, payment workflows, third-party integrations, testing, deployment and support using Git, GitHub and Coolify."
    ],
  },
  {
    company: "ENS Enterprises",
    role: "Associate Software Engineer",
    period: "Feb 2025 – Jan 2026",
    location: "Noida, India",
    points: [
      "Developed 5+ client-facing web applications and dashboards using React.js, Next.js, JavaScript, TypeScript, HTML5 and CSS3.",
      "Built reusable UI components, dashboards, forms, tables, filters and data-driven workflows across multiple client projects.",
      "Contributed to the company's in-house employee management and CRM platform covering attendance, leave management, employee records and organizational workflows.",
      "Integrated REST APIs and backend services for data management, authentication, reporting, validation and business workflows.",
      "Improved application quality through debugging, performance optimization, responsive UI enhancements, cross-browser testing and production issue resolution.",
    ],
  },
  {
    company: "AAJUX Design Studio",
    role: "Frontend Developer",
    period: "May 2023 – Dec 2024",
    location: "Noida, India",
    points: [
      "Developed and delivered 10+ responsive websites and web applications using React.js, Next.js, JavaScript, HTML5 and CSS3 for business and corporate clients.",
      "Translated Figma designs and UI/UX requirements into reusable, production-ready interfaces across desktop, tablet and mobile.",
      "Built interactive web experiences using Framer Motion, modern frontend practices and component-based development.",
      "Integrated REST APIs, third-party services and payment workflows to build functional, data-driven web applications.",
    ],
  },
];

export const projects = [
  {
    name: "SnakTap",
    period: "2026 – Present",
    status: "Live in production",
    url: "https://snaktap.com",
    summary: "India’s AI-waiter restaurant platform — AI-powered ordering, QR digital menus, smart upsells, payments and real-time table management.",
    built: [
      "Admin Dashboard",
      "Merchant Dashboard",
      "Dine-In Web App",
      "Delivery Partner Web App"
    ],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs"
    ],
    points: [
      "Developed the complete Admin and Merchant dashboards for managing restaurants, menus, orders, tables and staff.",
      "Built the Dine-In web app for restaurants and the Delivery Partner web app for order pickup and delivery workflows.",
      "Contributed to AI-powered conversational ordering that helps guests discover dishes and complete orders."
    ]
  },
  {
    name: "Menu Library",
    period: "2026",
    status: "Live in production",
    url: "https://library.fenebris.in",
    summary: "AI-powered bulk menu library and standalone product: upload a merchant’s menu and AI analyses it, matches items and categories from a central dish catalog, and prepares a ready-to-use menu that syncs straight into the SnakTap dashboard.",
    built: [
      "AI menu upload & analysis",
      "Central dish & category catalog",
      "Review, add, edit & delete flow",
      "One-click sync to SnakTap"
    ],
    tech: ["Next.js", "React.js", "TypeScript", "Node.js", "AI APIs", "REST APIs"],
    points: [
      "Restaurants upload their existing menu; AI parses it and maps dishes, sizes, prices and add-ons to the pre-built catalog.",
      "Merchants review every name and price, then add, update or delete items before anything goes live.",
      "Safe imports with backups and one-click undo, and direct sync into the SnakTap merchant dashboard — cutting restaurant onboarding to minutes."
    ]
  },
  {
    name: "PickBrew",
    period: "2026",
    status: "Live in production",
    url: "https://pickbrew.com",
    summary: "Digital ordering and merchant management platform for coffee shops and food-service businesses, with menus, loyalty and Square POS sync.",
    built: [
      "Admin Dashboard",
      "Merchant Dashboard",
      "Dine-In Ordering",
      "Delivery Partner Web App"
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Square API"
    ],
    points: [
      "Developed the Admin and Merchant dashboards for menus, products, orders, customers and business settings.",
      "Built the Dine-In ordering flow and the Delivery Partner web app end-to-end.",
      "Integrated Square POS APIs to sync menu and product data between merchant Square systems, the dashboard and customer ordering."
    ]
  },
  {
    name: "Fenebris US",
    period: "2026",
    status: "Live in production",
    url: "https://fenebris.us",
    summary: "Lead-generation and appointment-booking product for US home-service contractors — HVAC, roofing, plumbing and electrical.",
    built: [
      "Admin Dashboard",
      "Service Provider Dashboard"
    ],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "REST APIs"
    ],
    points: [
      "Developed the complete Admin Dashboard for managing service providers, leads, appointments and platform operations.",
      "Built the Service Provider Dashboard where contractors track booked appointments, lead status and performance.",
      "Implemented API integrations, authentication and responsive, data-driven dashboard UI."
    ]
  },
  {
    name: "PlaySlot",
    period: "2026",
    status: "Live demo",
    url: "https://play-slot-opal.vercel.app",
    summary: "Multi-sport ground booking platform for playground owners — players book slots via QR code and WhatsApp, and one shared slot store means zero double-bookings across sports.",
    built: [
      "Owner Dashboard & slot manager",
      "WhatsApp booking flow",
      "QR-code booking links",
      "Multi-sport conflict-free scheduling"
    ],
    tech: ["Next.js", "React.js", "TypeScript", "WhatsApp", "Vercel"],
    points: [
      "Owners share a QR code or WhatsApp link with customers, who pick a sport and slot and get an instant booking confirmation with a booking ID.",
      "A single shared slot store across cricket, football and box cricket — booking a slot for one sport blocks it for every other sport on the same ground.",
      "Owner dashboard to view, block and manage the day’s slots and bookings in real time."
    ]
  },
  {
    name: "Sports Complex Plot Designer",
    period: "2026",
    status: "Live demo",
    url: "https://sports-complex-plot-designer.vercel.app",
    summary: "Interactive site-planning tool for designers and builders of sports grounds — lay out courts and facilities on a scaled plot and show clients exactly how the finished complex will look before construction starts.",
    built: [
      "Drag-and-drop plan editor",
      "Auto-arrange & “Will it fit?” check",
      "Live site totals & plot schedule",
      "Save/open, PDF & image export"
    ],
    tech: ["Next.js", "React.js", "TypeScript", "Vercel"],
    points: [
      "Scaled plot canvas in feet or metres with multiple plots, setbacks, entry/exit points, compass and measurement overlays.",
      "Place, rotate, lock and arrange courts; the tool checks capacity and auto-arranges facilities to fit the plot.",
      "Live site totals (built-up area, playing surface, paths, free space), undo/redo, and export of the final plan as PDF or image to share with clients."
    ]
  },
  {
    name: "Staff Management Portal",
    period: "2025",
    summary: "Full-stack employee management and CRM-style internal platform for company-wide employee information and operational workflows.",
    built: [
      "Admin, HR, CEO & Employee dashboards"
    ],
    tech: [
      "Next.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    points: [
      "Role-based dashboards for 4 user roles: Admin, HR, CEO and Employees.",
      "7+ modules: attendance, leave management, employee records, team structure, resource tracking, birthdays and internal requests.",
      "REST APIs and MongoDB data models with Node.js and Express.js."
    ]
  }
];

export const clientWork = [
  {
    label: "AI SaaS product · Fenebris",
    title: "SnakTap",
    desc: "AI-waiter restaurant platform. I built the Admin & Merchant dashboards, Dine-In web app and Delivery Partner web app.",
    url: "https://snaktap.com",
    image: "/images/work/snaktap.jpg",
    featured: true
  },
  {
    label: "AI product · Fenebris",
    title: "Menu Library",
    desc: "AI bulk-menu product: upload a menu, AI builds a clean catalog, merchants review it and sync it to SnakTap in one click.",
    url: "https://library.fenebris.in",
    image: "/images/work/menu-library.jpg",
    featured: true
  },
  {
    label: "SaaS product · Fenebris",
    title: "PickBrew",
    desc: "Coffee-shop ordering platform. I built the Admin & Merchant dashboards, Dine-In ordering and Delivery Partner web app.",
    url: "https://pickbrew.com",
    featured: true
  },
  {
    label: "Fenebris · USA",
    title: "Fenebris US",
    desc: "Lead-generation product for US home-service contractors. I built the Admin Dashboard and Service Provider Dashboard.",
    url: "https://fenebris.us",
    image: "/images/work/fenebris-us.jpg",
    featured: true
  },
  {
    label: "Booking platform",
    title: "PlaySlot",
    desc: "Playground booking platform: owner dashboard plus QR and WhatsApp booking with zero double-bookings across sports.",
    url: "https://play-slot-opal.vercel.app/",
    image: "/images/work/playslot.jpg",
    featured: true
  },
  {
    label: "Design tool",
    title: "Sports Complex Plot Designer",
    desc: "Site-planning tool to lay out courts on a scaled plot, check fit and export plans to show clients before construction.",
    url: "https://sports-complex-plot-designer.vercel.app/",
    image: "/images/work/plot-designer.jpg",
    featured: true
  },
  {
    label: "Company website",
    title: "Fenebris India",
    desc: "Company site for web development, SEO and managed IT services aimed at small and mid-sized businesses.",
    url: "https://fenebrisindia.com",
    image: "/images/work/fenebris-india.jpg",
    featured: true
  },
  {
    label: "Non-profit",
    title: "Indo-American Charity Foundation",
    desc: "Website for a Houston-based charity covering events, membership and online donations.",
    url: "https://indo-america-aajux.vercel.app/",
    image: "/images/work/indo-america.jpg"
  },
  {
    label: "Social platform",
    title: "Freeze Crowd",
    desc: "Social media web app with profiles, a news feed, posts, messaging and notifications.",
    url: "https://freeze-crowd.vercel.app/",
    image: "/images/work/freeze-crowd.jpg"
  },
  {
    label: "Education",
    title: "RootCom Academy",
    desc: "Coaching institute website showcasing commerce courses, stories and admissions.",
    url: "https://root-academy-aajux.vercel.app/",
    image: "/images/work/root-academy.jpg"
  },
  {
    label: "Facility services",
    title: "Gurukripa Services",
    desc: "Hospitality and facility management company website with services and client showcase.",
    url: "https://gurukripta.vercel.app/",
    image: "/images/work/gurukripta.jpg"
  },
  {
    label: "Security services",
    title: "Dolphin Detective",
    desc: "Responsive website for a detective and security agency with services and quote requests.",
    url: "https://dolphin-detective.vercel.app/",
    image: "/images/work/dolphin-detective.jpg"
  },
  {
    label: "Brand experience",
    title: "Bob & Scott",
    desc: "Interactive, animated brand landing experience.",
    url: "https://bob-scott-test.vercel.app/",
    image: "/images/work/bob-scott.jpg"
  }
];

export const education = {
  school: "Rajkiya Engineering College, Sonbhadra",
  degree: "Bachelor of Technology in Computer Science",
  period: "Graduated Jun 2023",
  score: "CGPA 7.5 / 10",
};

export const emailjsConfig = {
  serviceId: "service_d0iq9tk",
  templateId: "template_r6vnu2g",
  publicKey: "jDmRih3wWZgZvSHVu",
};
