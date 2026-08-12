export const profile = {
  name: "Kavya Arora",
  role: "Software Engineer",
  location: "Noida, India",
  phone: "+91 6375310709",
  email: "kavyaarora1302@gmail.com",
  summary:
    "I ship software used by 1,000+ people in production, with a strong grip on React, Node.js, Express.js, SQL, Git, and DSA. I learn fast, work well in Agile teams, and care about building software that's clean, reliable, and genuinely useful.",
  links: {
    linkedin: "https://www.linkedin.com/in/kavya-arora-92a989225/",
    github: "https://github.com/KavyaArora1302",
    leetcode: "https://leetcode.com/u/Kavya_Arora13/",
  },
};

export const education = [
  {
    degree: "B.E. in Computer Science Engineering",
    school: "Chandigarh University, Punjab, India",
    period: "Jul 2021 — May 2025",
    detail: "CGPA 8.05 / 10",
  },
  {
    degree: "Higher Secondary School Certificate (XII)",
    school: "Children Sr. Sec. School",
    period: "Jul 2019 — May 2021",
    detail: "89.4%",
  },
];

export const experience = [
  {
    company: "Clouwood",
    role: "Software Engineer",
    location: "Noida",
    period: "Feb 2025 — Present",
    current: true,
    points: [
      "Developed a cross-platform desktop application for hospitality giants, using AWS cloud services to manage and scale security systems (door locks, access control) for 1,000+ active global users.",
      "Engineered a centralized logging mechanism in React, backed by SQLite and IPC, unified through Redux — improving system observability and event traceability.",
      "Integrated AI tools (ChatGPT, Claude, Cursor) into daily workflows, cutting debugging time by 40% and accelerating feature delivery by 30%.",
    ],
    stack: ["React", "Redux", "AWS", "SQLite", "IPC", "Electron"],
  },
  {
    company: "3rd Shade",
    role: "Software Developer Intern",
    location: "Pune",
    period: "Sep 2024 — Feb 2025",
    current: false,
    points: [
      "Collaborated with designers in Figma to implement modern frontend UI with Tailwind CSS and Bootstrap, ensuring cross-browser compatibility and SEO best practices.",
      "Built backend services with Node.js and Express.js, implementing JWT / OAuth2 auth within a microservices architecture following Clean Code principles.",
      "Shipped RESTful APIs documented with Swagger and Postman, adding Redis caching that cut response times by 10% — all under Test-Driven Development.",
    ],
    stack: ["Node.js", "Express.js", "Tailwind CSS", "Redis", "Swagger", "TDD"],
  },
  {
    company: "Macrogoogol",
    role: "Co-Founder",
    location: "Remote",
    period: "May 2022 — Aug 2022",
    current: false,
    points: [
      "Delivered a production-ready, scalable full-stack learning platform (React.js, Node.js, Express.js, MongoDB) that generated 10K+ in sales.",
      "Set up Git Flow branching and CI/CD pipelines to streamline collaboration, enforcing Clean Code across the team.",
      "Worked with 5 developers and 2 designers in an Agile, Figma-driven workflow to ship responsive UIs in Next.js and Tailwind, running code reviews on every PR.",
    ],
    stack: ["React.js", "Next.js", "MongoDB", "CI/CD", "Figma"],
  },
];

export const projects = [
  {
    name: "Facial Verification Tool",
    tagline: "Client-side face matching for remote exam monitoring",
    description:
      "A privacy-first identity verification tool built for remote exam proctoring. Face matching runs entirely client-side, so sensitive biometric data never leaves the browser.",
    points: [
      "TensorFlow.js-based recognition with 68-point landmark detection and euclidean distance matching.",
      "Video frame sampling tuned for real-time accuracy without hammering the client's CPU.",
      "Architected to scale to millions of concurrent verifications.",
    ],
    stack: ["React.js", "Face-API", "TensorFlow.js", "Tailwind CSS", "JavaScript"],
    href: "#",
  },
  {
    name: "Commix",
    tagline: "A full MERN e-commerce build for a beauty brand",
    description:
      "A practice e-commerce platform simulating a real beauty-brand storefront — product catalog, cart, and secure order management end to end.",
    points: [
      "Full MERN stack: MongoDB, Express.js, React.js, Node.js, with Redux for state.",
      "Responsive, cross-browser UI wired to the backend via the Fetch API.",
      "Order management built with data integrity and edge cases in mind.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux"],
    href: "#",
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Java", "Python", "Go", "C / C++", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["React.js", "Next.js", "Angular.js", "Redux", "Tailwind CSS", "Node.js", "Express.js", "Electron.js", "Jest"],
  },
  {
    label: "Tools, Platforms & Data",
    items: ["Git", "Figma", "MongoDB", "SQLite", "Neo4j", "Postman", "Kafka", "AWS", "GCP", "Docker", "Kubernetes", "Redis", "Nginx", "Firebase", "Webpack", "Vite", "Swagger", "GitHub Actions"],
  },
  {
    label: "Core Concepts",
    items: ["Data Structures & Algorithms", "OOP", "CI/CD", "SDLC", "Agile", "System Design", "Debugging", "Microservices"],
  },
];

export const achievements = [
  {
    title: "2nd Place — National Hackathon",
    detail: "Placed 2nd in a 36-hour national hackathon, earning ₹20,000 for the win.",
  },
  {
    title: "300+ DSA Problems Solved",
    detail: "Sustained practice across data structures and algorithms to sharpen problem-solving speed.",
  },
];
