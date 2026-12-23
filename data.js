
const DEFAULT_PORTFOLIO_DATA = {
  personal: {
    name: "MD. SAZIB",
    title: "Professional Web Developer",
    eyebrow: "Full-Stack Web Developer",
    location: "Dhaka, Bangladesh",
    phone: "+8801614849017",
    email: "sazibbd140@gmail.com",
    linkedin: "https://linkedin.com/in/sazib55",
    github: "https://github.com/sazib556",
    availability: "Available for opportunities",
    heroIntro:
      "A results-driven Full-Stack Web Developer based in Dhaka, Bangladesh, crafting responsive, scalable, and user-focused web applications with clean, maintainable code.",
    about:
      "I am a highly motivated and results-oriented Full-Stack Web Developer with strong technical expertise in HTML, CSS3, Bootstrap, PHP, Laravel, JavaScript, jQuery, WordPress, React.js, Vue.js, and MySQL.",
    about2:
      "I have experience developing responsive, user-friendly, and scalable web applications, implementing RESTful APIs, CRUD operations, authentication systems, and efficient database solutions. I hold an Honours degree in Statistics, which has strengthened my analytical, logical thinking, and problem-solving abilities. I am passionate about writing clean, maintainable code, exploring emerging technologies, and delivering high-quality software solutions.",
    cvPath: "assets/cv/MD-Sazib-CV.pdf",
    profileImage: "assets/images/profile-default.svg",
  },
  skills: {
    frontend: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript",
      "jQuery",
      "React.js",
      "Vue.js",
    ],
    backend: ["PHP", "Laravel", "WordPress"],
    database: ["MySQL"],
  },
  projects: [
    {
      id: "p1",
      title: "Courier Service – Web Application",
      category: "Web Application",
      description:
        "A full-featured courier management platform for booking parcels, tracking shipments in real time, and managing multi-role operations.",
      technologies: ["PHP", "React", "MySQL"],
      features: [
        "Customers can book parcels online",
        "Real-time shipment status tracking",
        "Separate dashboards for Super Admin, Branch Admin, Delivery Personnel, and Customers",
        "Parcel assignment management",
        "Delivery updates and shipment history",
        "Delivery charge and payment management",
        "Customer, branch admin, and delivery personnel management",
      ],
      liveUrl: "http://www.sazib69.lovestoblog.com",
      githubUrl: "",
      image: "assets/images/projects/project-courier.svg",
    },
    {
      id: "p2",
      title: "RideShareBD – Web Application",
      category: "Web Application",
      description:
        "A ride-sharing platform with secure authentication, role-based access, and streamlined ride booking and management workflows.",
      technologies: ["React", "Laravel", "MySQL"],
      features: [
        "Secure user authentication",
        "Role-based access control",
        "Ride booking functionality",
        "Driver management",
        "Ride status tracking",
        "Admin dashboard",
        "User, driver, and ride management",
      ],
      liveUrl: "",
      githubUrl: "",
      image: "assets/images/projects/project-rideshare.svg",
    },
    {
      id: "p3",
      title: "Task Management System",
      category: "Web Application",
      description:
        "A task management solution for teams with role-based dashboards and clear task lifecycle tracking from pending to completion.",
      technologies: ["Laravel", "Vue.js", "MySQL"],
      features: [
        "Company Admin and Project Manager dashboards",
        "Create, edit, delete, and update tasks",
        "Task status management",
        "Pending, In Progress, and Completed task categories",
        "Centralized task management dashboard",
      ],
      liveUrl: "",
      githubUrl: "",
      image: "assets/images/projects/project-task.svg",
    },
  ],
  experience: [
    {
      id: "e1",
      title: "Assistant Teacher – Mathematics",
      organization: "New Dhaka Ideal School & College",
      duration: "01 January 2024 – 31 December 2024",
      type: "Full-time",
      description:
        "Taught mathematics with a focus on building strong analytical foundations, clear communication, and structured problem-solving — skills that directly support my approach to software development.",
    },
  ],
  education: [
    {
      id: "ed1",
      degree: "B.Sc in Statistics",
      institute: "Dhaka College under the University of Dhaka",
      resultLabel: "CGPA",
      result: "2.75 / 4.00",
      year: "2023",
      group: "",
    },
    {
      id: "ed2",
      degree: "Higher Secondary Certificate (HSC)",
      institute: "Gopaldi Nazrul Islam Babu College",
      resultLabel: "GPA",
      result: "5.00 / 5.00",
      year: "2019",
      group: "Science",
    },
    {
      id: "ed3",
      degree: "Secondary School Certificate (SSC)",
      institute: "Chaitankanda Golam Mohammad High School",
      resultLabel: "GPA",
      result: "4.95 / 5.00",
      year: "2017",
      group: "Science",
    },
  ],
  training: {
    title: "Web Development Application",
    institute: "IsDB-BISEW IT Scholarship Programme",
    duration: "8.5 Months",
    location: "Agargaon, Dhaka-1207",
  },
  tools: [
    {
      name: "Visual Studio Code",
      icon: "bi-code-square",
      colorClass: "",
      description: "Primary code editor for fast, efficient development.",
    },
    {
      name: "Git",
      icon: "bi-git",
      colorClass: "icon-orange",
      description: "Version control for clean, trackable code history.",
    },
    {
      name: "GitHub",
      icon: "bi-github",
      colorClass: "icon-light",
      description: "Collaboration, hosting, and project management.",
    },
    {
      name: "ChatGPT",
      icon: "bi-robot",
      colorClass: "icon-cyan",
      description: "AI assistant for ideas, debugging, and productivity.",
    },
    {
      name: "GitHub Copilot",
      icon: "bi-stars",
      colorClass: "icon-purple",
      description: "AI-powered coding suggestions inside the editor.",
    },
    {
      name: "AI Tools",
      icon: "bi-cpu",
      colorClass: "icon-green",
      description: "Modern AI tools to speed up research and workflows.",
    },
  ],
  languages: [
    { name: "Bangla", level: "Native", percent: 100 },
    { name: "English", level: "Intermediate", percent: 65 },
  ],
  seo: {
    title: "MD. SAZIB | Professional Web Developer",
    description:
      "Portfolio of MD. SAZIB, a Full-Stack Web Developer skilled in Laravel, PHP, JavaScript, React, Vue, and MySQL.",
  },
};
