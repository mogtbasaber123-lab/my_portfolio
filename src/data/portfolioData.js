export const portfolioData = {
  developerName: "Mogtaba Mohammed",
  firstName: "Mogtaba",
  lastName: "Mohammed",
  aliasName: "Mogtaba Saber",
  title: "Junior Flutter Developer",

  // Custom GIF Image URLs (Place GIF files in public/assets/images/)
  heroGifUrl: "assets/images/hero.gif",
  aboutGifUrl: "assets/images/about.gif",

  // Hero Section Content
  heroGreeting: "Hi, I'm",
  heroDescription:
    "I build clean, cross-platform mobile applications using Flutter & Dart. Currently seeking internship or entry-level opportunities to create impactful mobile experiences.",
  cvDownloadUrl: "https://github.com/mogtbasaber123-lab",

  // About Me Section Content
  aboutHeading: "About Me",
  aboutText:
    "Software Engineering student at Nile University, passionate about mobile app development with Flutter & Dart. Experienced in building real-world mobile apps (Aura, Darak, Time Tracker), desktop systems (Java Swing, C# .NET), and relational databases (Oracle 21c XE, MySQL).",

  education: [
    { school: "Nile University", degree: "Bachelor's in Software Engineering", year: "In Progress", type: "University" },
    { school: "Abdallah Kareem Eldin", degree: "High School Certificate", year: "Completed", type: "High School" },
    { school: "Al-Tadamon Boys", degree: "Primary Education", year: "Completed", type: "Primary School" }
  ],

  aboutTraits: [
    { title: "Problem Solver", icon: "Lightbulb" },
    { title: "Detail Oriented", icon: "Target" },
    { title: "Clean Code Advocate", icon: "Code2" },
    { title: "Always Learning", icon: "BookOpen" },
    { title: "Team Player", icon: "Users" },
    { title: "Curious Mind", icon: "Sparkles" },
  ],

  // Skills & Technologies Section (Only technologies with image files in public/assets/images/)
  skills: [
    { name: "Flutter", logoUrl: "/assets/images/Flutter.png", description: "Cross-Platform Engine" },
    { name: "Dart", logoUrl: "/assets/images/Dart.png", description: "Sound Null-Safe Language" },
    { name: "Firebase", logoUrl: "/assets/images/Firebase.png", description: "Cloud Database & Auth" },
    { name: "Hive", logoUrl: "/assets/images/Hive.png", description: "Ultra-Fast Local NoSQL" },
    { name: "Java", logoUrl: "/assets/images/Java.png", description: "Core OOP & Desktop GUI" },
  ],

  // Selected Work Projects Section
  selectedProjects: [
    {
      id: "aura",
      title: "Aura Perfumes App",
      description: "Mobile e-commerce application for luxury perfumes with catalog, cart & checkout system.",
      techStack: ["Flutter", "Dart", "Firebase"],
      deviceType: "mobile",
      mockupBg: "#FFF0E5",
      accentColor: "#FF6B00",
      liveUrl: "https://github.com/mogtbasaber123-lab",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
    {
      id: "darak",
      title: "Darak (دارك)",
      description: "Real estate mobile application helping users browse, filter & inquire about property listings.",
      techStack: ["Flutter", "Dart", "Hive"],
      deviceType: "mobile",
      mockupBg: "#F0F4F8",
      accentColor: "#3B82F6",
      liveUrl: "https://github.com/mogtbasaber123-lab",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
    {
      id: "timetracker",
      title: "Time Tracking App",
      description: "Personal task & time management mobile app built with local persistence using Hive & SharedPreferences.",
      techStack: ["Flutter", "Hive", "SharedPreferences"],
      deviceType: "mobile",
      mockupBg: "#F5F3FF",
      accentColor: "#8B5CF6",
      liveUrl: "https://github.com/mogtbasaber123-lab",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
    {
      id: "smartclinic",
      title: "SmartClinic Desktop",
      description: "Java Swing GUI desktop application for clinic appointment scheduling, patient billing & records.",
      techStack: ["Java", "Swing", "MySQL"],
      deviceType: "desktop",
      mockupBg: "#F8F0F0",
      accentColor: "#EF4444",
      liveUrl: "https://github.com/mogtbasaber123-lab",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
    {
      id: "filemanagement",
      title: "File Management System",
      description: "Desktop file management system built with C# .NET Windows Forms (Team project with Abdallah Abas & Omer Abdulaziz).",
      techStack: ["C#", ".NET", "WinForms"],
      deviceType: "desktop",
      mockupBg: "#FAF3EC",
      accentColor: "#FF6B00",
      liveUrl: "https://github.com/mogtbasaber123-lab",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
    {
      id: "accountant",
      title: "Accountant Portfolio",
      description: "Custom responsive portfolio website designed for an accountant and published on Netlify.",
      techStack: ["HTML/CSS", "JavaScript", "Netlify"],
      deviceType: "desktop",
      mockupBg: "#EBF5FF",
      accentColor: "#0284C7",
      liveUrl: "https://netlify.com",
      githubUrl: "https://github.com/mogtbasaber123-lab",
    },
  ],

  // Experience & Leadership Section Content
  experience: [
    {
      id: "exp-digidan",
      period: "2024 - Present",
      role: "Vice President",
      company: "DigiDan Initiative",
      description: "Non-profit youth volunteer initiative designing and building free websites and portfolios for small community projects.",
      icon: "Users",
    },
    {
      id: "exp-ibm",
      period: "2024",
      role: "Certified Trainee",
      company: "IBM Flutter Assessments",
      description: "Completed IBM online assessments in Flutter Mobile App Development, Local Data Persistence, and App Deployment.",
      icon: "Award",
    },
    {
      id: "exp-university",
      period: "2022 - Present",
      role: "Software Engineering Student",
      company: "Nile University",
      description: "Studying core software engineering, OOP, algorithms, relational database schemas (Oracle 21c XE), and app architecture.",
      icon: "BookOpen",
    },
  ],

  // My Process Section Content
  processSteps: [
    {
      step: "01",
      title: "Discover",
      description: "Analyze app requirements & user flow.",
      icon: "Search",
    },
    {
      step: "02",
      title: "Design",
      description: "Plan UI layout & state management.",
      icon: "Pencil",
    },
    {
      step: "03",
      title: "Develop",
      description: "Write clean Flutter & Dart code.",
      icon: "Code",
    },
    {
      step: "04",
      title: "Deploy",
      description: "Test on device & configure storage.",
      icon: "Rocket",
    },
    {
      step: "05",
      title: "Improve",
      description: "Refactor, optimize performance & iterate.",
      icon: "TrendingUp",
    },
  ],

  // Contact Info & Footer Section
  contact: {
    headingPart1: "Let's build something",
    headingPart2: "impactful together.",
    email: "eng.mogtaba.saber@gmail.com",
    phone: "Available upon request",
    location: "Nile University • Sudan",
    githubUrl: "https://github.com/mogtbasaber123-lab",
    linkedinUrl: "https://linkedin.com",
    twitterUrl: "https://twitter.com",
    copyrightYear: "2024",
  },
};
