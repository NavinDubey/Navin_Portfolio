import {
  SiKotlin,
  SiJetpackcompose,
  SiAndroidstudio,
  SiFirebase,
  SiGradle,
  SiOpenjdk,
  SiGit,
  SiFigma,
  SiSpringboot,
  SiSqlite,
  SiGooglecloud,
  SiGithubactions,
  SiFlutter,
  SiDart,
  SiPython,
} from "react-icons/si";

export const profile = {
  name: "Navin Dubey",
  role: "Android Developer",
  roles: ["Android Developer", "Kotlin Engineer", "Jetpack Compose", "Mobile Architecture"],
  tagline:
    "I craft fast, beautiful and scalable Android apps with Kotlin, Jetpack Compose and clean architecture — from first sketch to Play Store.",
  email: "naveendubey9767@gmail.com",
  location: "Nashik, India",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/in/navin-dubey-710785225",
  whatsapp: "https://wa.me/+919767994361",
  resume: "./NavinDubeyResume.pdf",
  about: [
    "I'm an Android developer with over 3 years of experience building and shipping production apps. I focus on smooth 60fps interfaces, offline-first design and maintainable code that teams can scale over time.",
    "I specialise in Kotlin, Jetpack Compose, Coroutines and Flow, and modular MVVM/MVI architecture using Hilt, Room and Retrofit. I enjoy working closely with teams to turn requirements into reliable, user-friendly apps.",
  ],
};

export const stats = [
  { value: 3, suffix: "+", label: "Years experience" },
  { value: 4, suffix: "+", label: "Apps shipped" },
  { value: 100, suffix: "+", label: "Total downloads" },
  { value: 4.8, suffix: "★", label: "Avg. Play rating", decimals: 1 },
];

export const skills = [
  { name: "Kotlin", icon: SiKotlin, level: 95, color: "#a97bff" },
  { name: "Java", icon: SiOpenjdk, level: 85, color: "#f89820" },
  { name: "Dart", icon: SiDart, level: 90, color: "#0175C2" },
  { name: "Python", icon: SiPython, level: 85, color: "#3776AB" },
  { name: "Jetpack Compose", icon: SiJetpackcompose, level: 92, color: "#3ddc84" },
  { name: "Flutter", icon: SiFlutter, level: 92, color: "#02569B" },
  { name: "Android SDK", icon: SiAndroidstudio, level: 94, color: "#4285f4" },
  { name: "Firebase", icon: SiFirebase, level: 88, color: "#ffca28" },
  { name: "Gradle / CI", icon: SiGradle, level: 82, color: "#02303a" },
  { name: "Spring Boot API", icon: SiSpringboot, level: 86, color: "#6db33f" },
  { name: "Room / SQLite", icon: SiSqlite, level: 90, color: "#44a8e0" },
  { name: "GitHub Actions", icon: SiGithubactions, level: 80, color: "#2088ff" },
  { name: "Google Cloud", icon: SiGooglecloud, level: 75, color: "#ea4335" },
  { name: "Git", icon: SiGit, level: 92, color: "#f05032" },
  { name: "Figma", icon: SiFigma, level: 78, color: "#f24e1e" },
];

export const marquee = [
  "Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Hilt", "Room", "Retrofit",
  "MVVM", "MVI", "Clean Architecture", "Material 3", "WorkManager", "CameraX", "Unit Testing",
];

export const projects = [
  {
    title: "Brokerlink",
    category: "Real Estate Management System",
    description:
      "Developed a multi-role real estate management platform with dedicated dashboards for Site Head, Sales Manager, and Broker to streamline lead tracking, property sales, and team coordination.",
    features: [
      "Role-based secure authentication with dedicated dashboards",
      "Hierarchical workflow connecting brokers and sales managers",
      "Smart lead capture and automatic client assignment",
      "Real-time notifications for new lead creation",
      "WhatsApp integration for sharing property brochures and details",
      "Python-based API architecture for third-party integrations",
      "Real-time lead tracking, sales analytics, and dashboard insights"
    ],
    tags: [
      "Flutter",
      "dart",
      "Python",
      "REST API",
      "WhatsApp Integration",
      "Firebase"
    ],
    stats: "100+ active users • 4.8★ on Play Store",
    gradient: ["#3ddc84", "#0ea5a4"],
    link: "https://play.google.com/store/apps/details?id=com.threequbes.bridge&hl=en",
  },
  {
    title: "FF Better Cotton",
    category: "Field Management",
    description:
      "Application create for the Filed Facilitator they can Perform the task which are given to them and they can update the task",
    tags: ["Kotlin", "Maps SDK", "Hilt", "Flow"],
    stats: "200+ active users • 4.8★ on Play Store",
    gradient: ["#6366f1", "#06b6d4"],
    link: "https://play.google.com/store/apps/details?id=com.nimble.lupin.user&hl=en",
  },
  {
    title: "FPO MIS",
    category: "Stock and Inventory Management",
    description:
      "Streamline your business with our all-in-one Invoice G Inventory Tracker. Effortlessly manage invoices, track purchases, sales, payments, returns, funding, and stock levels—all in one app. Simplify inventory management and take full control of your business!",
    tags: ["Kotlin", "MVVM", "Retrofit", "coroutine", "Modularization"],
    stats: "200+ active users • 4.8★ on Play Store",
    gradient: ["#f59e0b", "#ef4444"],
    link: "https://play.google.com/store/apps/details?id=com.nimble.stockanalysis&hl=en",
  },
  {
    title: "Manager Better Cotton",
    category: "Social",
    description:
      "This Application made for the Managers they can track the task completed by the Field Facilitators and Assign Task , Create Task, Update Task , Create Use",
    tags: ["Firebase", "WebSocket", "Compose", "WorkManager"],
    stats: "150+ active users • 4.8★ on Play Store",
    gradient: ["#ec4899", "#8b5cf6"],
    link: "https://play.google.com/store/apps/details?id=com.nimble.lupin.pu_manager&hl=en",
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Techish",
    period: "Jun 2025 — Present",
    points: [
      "Architected and shipped Android and Flutter apps end-to-end — from feature design to Google Play Console deployment, refactored legacy codebase to MVVM + Clean Architecture, cutting load time by 25% and ANR crashes by 40%",
      "Developed Python REST APIs and integrated with mobile apps using Retrofit + Coroutines; implemented authentication,pagination and error handling for robust client–server communication",
      "Engineered real-time features using Firebase (Firestore, FCM) and designed offline-first architecture with Room and background sync via WorkManager",
    ],
  },
  {
    role: "Android Developer",
    company: "Nimble Intelligent Solutions",
    period: "Feb 2024 — May 2025",
    points: [
      "Sole Android developer for 3 production apps in Kotlin/Java — owned architecture decisions, API integration, and all Google Play Store releases",
      "Implemented MVVM + Clean Architecture across all projects; introduced Hilt for dependency injection",
      "Built real-time features using Firebase (Auth, Firestore, FCM) supporting 500+ concurrent users",
      "Designed REST API integration layer using Retrofit + Coroutines + Flow, with error handling, pagination, and request retry logic for robust client–server communication",
      "Integrated payment gateways and worked extensively with MySQL and backend APIs for data management",
      "Created PDF invoices, reports, and complex business logic for real-world use cases",
      "Reduced manual operations by automating workflows through mobile solutions",
    ],
  },
];

export const services = [
  { title: "Native Android Apps", text: "Kotlin-first apps built with Compose, Material 3 and modern Jetpack libraries." },
  { title: "Architecture & Refactoring", text: "Modularisation, MVVM/MVI, DI and migration from legacy XML codebases." },
  { title: "Performance & Quality", text: "Startup, jank and memory profiling plus automated testing and CI/CD pipelines." },
];
