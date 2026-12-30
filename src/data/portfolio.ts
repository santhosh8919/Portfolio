export type Project = {
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
  technologies: string[];
  highlights: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    name: "Hope-I",
    subtitle: "Mental Wellness Assistant",
    image: "/hope-i.png",
    imageAlt: "Hope-I mental wellness application interface",
    description:
      "A full-stack mental wellness application that connects users and doctors through guided support and communication features.",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    highlights: [
      "JWT authentication and backend validation",
      "AI chatbot and doctor appointment booking",
      "Real-time user-doctor messaging with Socket.IO",
      "Separate user, doctor, and administrator dashboards",
    ],
    github: "https://github.com/santhosh8919/Hope-i",
    demo: "https://hope-i-bot-1.onrender.com/",
  },
  {
    name: "Live Chat",
    subtitle: "Language Learning & Real-Time Chat",
    image: "/livechat.png",
    imageAlt: "Live Chat language learning and messaging application",
    description:
      "A language-learning community with authenticated member profiles, friend connections, and real-time conversations.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stream Chat", "JWT", "bcrypt.js"],
    highlights: [
      "JWT authentication with HTTP-only cookies",
      "Password hashing with bcrypt.js",
      "Profiles, language preferences, and friend requests",
      "Stream Chat messaging and notifications",
    ],
    github: "https://github.com/santhosh8919/livechat",
    demo: "https://streammm-1.onrender.com/",
  },
  {
    name: "HungerHelp",
    subtitle: "Surplus Food Management System",
    image: "/hungerhelp.png",
    imageAlt: "HungerHelp surplus food sharing application",
    description:
      "A web application connecting surplus-food donors with receivers through donation forms and dedicated dashboards.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Zod"],
    highlights: [
      "User registration and login APIs with JWT",
      "MongoDB schemas and REST APIs for user management",
      "Input validation with Zod",
      "Donor and receiver dashboards with donation forms",
    ],
    github: "https://github.com/santhosh8919/HungerHelp",
    demo: "https://hunger-help.vercel.app/",
  },
  {
    name: "FreeBook Exchange",
    subtitle: "Community Book Sharing",
    image: "/freebook.png",
    imageAlt: "FreeBook Exchange community book sharing application",
    description:
      "A MERN community platform for sharing free books, requesting exchanges, and chatting in separate member communities.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
    highlights: [
      "Book listings, search, categories, and exchange requests",
      "Member wishlists and matching alerts",
      "Private real-time chat with MongoDB message history",
      "Admin tools for records and read-only chat moderation",
    ],
    github: "https://github.com/santhosh8919/freebook_exchange",
    demo: "https://freebook-exchange.vercel.app/",
  },
];

export const skillGroups = [
  {
    title: "Programming",
    icon: "code",
    skills: ["Java", "JavaScript (ES6+)", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: "layers",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "RBAC"],
  },
  {
    title: "Database",
    icon: "database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    title: "Concepts",
    icon: "network",
    skills: [
      "OOP",
      "MVC",
      "Client-Server Architecture",
      "Debugging",
      "API Integration",
      "Error Handling",
    ],
  },
] as const;

export const experiences = [
  {
    role: "Full Stack Developer Intern",
    organization: "Cyber Hope Help Initiative Foundation",
    date: "May 2025 – July 2025",
    location: "On-site",
    points: [
      "Developed RESTful APIs using Node.js and Express.js with routing and middleware.",
      "Implemented JWT authentication and role-based access control.",
      "Contributed to the Hope-I mental wellness application.",
      "Learned cybersecurity concepts and web application security practices.",
    ],
  },
  {
    role: "AI Intern & Team Lead",
    organization: "Swecha AI",
    date: "August 2024 – September 2024",
    location: "On-site",
    points: [
      "Developed an AI-powered chatbot interface using React.js and Hugging Face.",
      "Explored fundamental AI concepts and applications.",
      "Coordinated communication between teachers and students.",
      "Collaborated with team members to complete project tasks.",
    ],
  },
] as const;

export const education = [
  {
    degree: "B.Tech – Computer Science and Engineering",
    school: "Rajiv Gandhi University of Knowledge Technologies (IIIT Basar)",
    date: "January 2022 – May 2026",
    result: "CGPA: 7.79/10",
  },
  {
    degree: "Pre-University Course – MPC",
    school: "Rajiv Gandhi University of Knowledge Technologies (IIIT Basar)",
    date: "September 2020 – August 2022",
    result: "CGPA: 8.33/10",
  },
  {
    degree: "SSC",
    school: "ZP High School, Akkannapet",
    date: "2019 – 2020",
    result: "CGPA: 10.0/10",
  },
] as const;

export const certifications = [
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-2483e9b5-0c18-4cb4-896b-e9bd2424bd35/",
  },
  {
    title: "Java Programmer",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/dba05e7084d6",
  },
  {
    title: "Aspire Leadership Program 2025",
    issuer: "Aspire Alumni Network",
    url: "https://www.linkedin.com/posts/santhoshmudavath_aspireleadership-aspirealumni-leadershipmatters-activity-7308528082590539777-iurx",
  },
] as const;

export const profileLinks = {
  github: "https://github.com/santhosh8919/",
  linkedin: "https://www.linkedin.com/in/santhoshmudavath/",
  leetcode: "https://leetcode.com/u/Mudavath_Santhosh/",
  email: "santhosh.mudavath2026@gmail.com",
  phone: "+91 78160 45639",
} as const;
