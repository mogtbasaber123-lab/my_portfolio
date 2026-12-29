export const portfolioData = {
  developerName: "Mogtaba Mohammed",
  firstName: "Mogtaba",
  lastName: "Mohammed",
  aliasName: "Mogtaba Saber",
  title: "Junior Flutter Developer",

  // Custom GIF Image URLs (Place GIF files in public/assets/images/)
  heroGifUrl: "assets/images/hero.gif?v=2",
  aboutGifUrl: "assets/images/about.gif",

  // Hero Section Content
  heroGreeting: "Hi, I'm",
  heroDescription:
    "I build clean, cross-platform mobile applications using Flutter & Dart. Currently seeking internship or entry-level opportunities to create impactful mobile experiences.",
  cvDownloadUrl: "https://github.com/mogtbasaber123-lab",

  // About Me Section Content
  aboutHeading: "About Me",
  aboutText:
    "Cross-Platform Software Engineer and Nile University student building responsive Flutter apps. Operations Coordinator at DigiDan, organizing teams to deliver free websites for community initiatives.",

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
    { title: "Curious Mind", icon: "Brain" },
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
  ],

  // Experience & Leadership Section Content
  experience: [
    {
      id: "exp-digidan",
      period: "2024 - Present",
      role: "Operations Coordinator",
      company: "DigiDan Initiative",
      description: "Organizing teams to deliver free websites for community initiatives.",
      icon: "Users",
      logoUrl: "/assets/images/DigiDan-logo.jpg",
      websiteUrl: "https://digidan.org",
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
    phone: "+249101299330",
    location: "Khartoum State • Sudan",
    githubUrl: "https://github.com/mogtbasaber123-lab",
    linkedinUrl: "https://www.linkedin.com/in/mogtaba-saber-135304383",
    twitterUrl: "https://twitter.com",
    copyrightYear: "2024",
  },
};
