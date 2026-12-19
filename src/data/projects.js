// ─── PROJECTS DATA ────────────────────────────────────────────────────────────
// Add, remove, or update projects here. UI auto-adapts.

export const projects = [
  {
    id: "fit-dish",
    title: "Diet Plan App",
    description:
      "A smart diet planning application that helps users create weekly, monthly, or yearly meal plans based on their budget, health conditions, and fitness goals such as weight loss, weight gain, or maintaining a healthy lifestyle.",

    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],

    image: "/fitdish1.png",
    github: "https://github.com/H123emt/Diet_Plan_App",
    liveDemo: "https://diet-plan-app-theta.vercel.app/",
    featured: true,
    detailedContent: {
      overview:
        "This is a full-stack diet planning platform designed to provide personalized meal recommendations based on a user's budget, health conditions, and fitness objectives. The system helps users maintain healthier eating habits through structured and customizable meal plans.",

      problem:
        "Many individuals struggle to create affordable and nutritionally balanced diet plans that align with their health conditions and fitness goals. Existing solutions often lack personalization and budget-aware recommendations.",

      solution:
        "Developed a personalized diet planning system that generates weekly, monthly, and yearly meal plans based on user preferences, budget constraints, nutritional requirements, and goals such as weight loss or weight gain.",

      architecture:
        "Built using React.js and Tailwind CSS for the frontend, Node.js and Express.js for the backend API layer, and MongoDB for storing user profiles, meal plans, and nutritional data. The application follows a client-server architecture with RESTful APIs.",

      features: [
        "Personalized meal planning based on fitness goals",
        "Budget-friendly diet recommendations",
        "Weekly, monthly, and yearly diet schedules",
        "Health condition-aware food suggestions",
        "Nutritional analysis including protein and vitamins",
        "Responsive and user-friendly interface",
        "Secure user data management with MongoDB",
        "Dynamic meal plan generation",
      ],
      screenshots: [],
    },
  },
  {
    id: "education-management-system",
    title: "Education Management System",
    description:
      "A comprehensive education management platform designed to streamline academic administration, including student enrollment, attendance tracking, faculty management, grade management, and class scheduling.",
    technologies: ["Java", "MySQL", "HTML", "CSS", "JavaScript"],

    image: "/LMS.png",
    github: "https://github.com/H123emt/Education_Management_System",
    liveDemo: null,
    featured: false,
    detailedContent: {
      overview:
        "The Education Management System is a desktop/web-based application developed to simplify and automate educational institution operations. It provides a centralized platform for managing students, faculty, attendance, academic records, and scheduling activities efficiently.",

      problem:
        "Educational institutions often rely on manual processes or disconnected systems to manage student records, attendance, faculty activities, and academic performance, leading to inefficiencies and data management challenges.",

      solution:
        "Developed a centralized management system that automates key academic and administrative processes, enabling institutions to manage student enrollment, attendance, faculty information, grades, and schedules through a user-friendly interface.",

      architecture:
        "Built using Java for business logic and application functionality, MySQL for database management, and HTML, CSS, and JavaScript for the user interface. The system follows a modular architecture with separate layers for data management, business logic, and presentation.",

      features: [
        "Student enrollment and profile management",
        "Faculty information and activity management",
        "Attendance tracking and monitoring",
        "Grade and academic performance management",
        "Class and timetable scheduling",
        "Centralized database management with MySQL",
        "User-friendly and responsive interface",
        "Efficient academic record maintenance",
      ],

      screenshots: [],
    },
  },
  {
    id: "home-stay-website",
    title: "Home-Stay Booking Website",
    description:
      "A modern and responsive home-stay booking platform that enables users to explore properties, view accommodation details, and submit booking inquiries through an intuitive and mobile-friendly interface.",

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide React"],

    image: "/homestay1.png",
    github: "https://github.com/H123emt",
    liveDemo: "https://home-stay-website-1lkw.vercel.app/",
    featured: false,
    detailedContent: {
      overview:
        "Developed a responsive home-stay booking website using Next.js and modern frontend technologies. The platform provides users with an engaging experience for browsing properties, viewing details, and sending booking inquiries.",

      problem:
        "Many small home-stay businesses lack a modern online presence that allows potential guests to easily discover properties, view accommodation details, and make booking inquiries from any device.",

      solution:
        "Built a fast, responsive, and user-friendly website that showcases available home-stay properties with detailed information and inquiry forms, making it easier for guests to connect with property owners.",

      architecture:
        "Developed using Next.js and TypeScript for performance and scalability, Tailwind CSS for modern responsive styling, and Lucide React for clean and consistent iconography. The application follows a component-based architecture for maintainability and reusability.",

      features: [
        "Responsive and mobile-friendly design",
        "Property listing and showcase pages",
        "Detailed property information display",
        "Booking inquiry forms",
        "Fast page loading with Next.js",
        "Reusable component-based architecture",
        "Modern UI with Tailwind CSS",
        "Cross-device compatibility",
      ],
      screenshots: [],
    },
  },
  {
    id: "parking-management-system",
    title: "Parking Management System",
    description:
      "It is a platform to manage and monetize parking areas inside residential societies that connects societies, residents, visitors, and the platform admin on one system, covering the entire flow from society onboarding, slot setup, and booking to entry/exit, payment, and reporting.",

    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "Laravel",
    ],

    image: "/parkingManagementSystem.png",
    github: "https://github.com/H123emt/Parking-Management-System",
    liveDemo: null,
    featured: true,
    detailedContent: {
      overview:
        "The Parking Management System is a full-stack platform designed to manage and monetize parking areas inside residential societies. It connects societies, residents, visitors, and the platform admin in one unified system—covering society onboarding, slot setup, booking, entry/exit tracking, payments, and reporting.",

      problem:
        "Residential societies often struggle to efficiently allocate, monitor, and monetize underutilized parking spaces while coordinating between residents, visiting guests, and society administrators using manual or disconnected processes.",

      solution:
        "Built a centralized, role-based parking management platform with a React and TypeScript frontend backed by a Laravel REST API, streamlining the end-to-end workflow from society onboarding and slot configuration to visitor booking, gate entry/exit, payment processing, and analytics reporting.",

      architecture:
        "Developed with React.js, TypeScript, and Tailwind CSS for a responsive, type-safe frontend, paired with PHP and Laravel on the backend to power role-based access control, booking workflows, payment handling, and RESTful API endpoints.",

      features: [
        "Society onboarding and parking slot setup",
        "Unified portal for societies, residents, visitors, and platform admin",
        "Parking slot booking and availability management",
        "Vehicle entry and exit tracking",
        "Integrated payment processing and parking monetization",
        "Reporting and analytics for society operations",
        "Type-safe frontend built with React.js and TypeScript",
        "RESTful backend API powered by PHP and Laravel with Tailwind CSS UI",
      ],
      screenshots: [],
    },
  },
  {
    id: "online-quiz-system",
    title: "Online Quiz System",
    description:
      "An online Quiz System is a web-based software that lets users create, manage, and take quizzes remotely. It tracks scores, and provides instant results to make learning and assessments faster and interactive.",

    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "PHP",
      "Laravel",
    ],

    image: "/quizapp.webp",
    github: "https://github.com/H123emt/quiz-app",
    liveDemo: null,
    featured: true,
    detailedContent: {
      overview:
        "The Online Quiz System is a full-stack web-based assessment platform that enables users to create, manage, and take quizzes remotely. It automatically tracks scores and delivers instant results to make learning and evaluations faster and more interactive.",

      problem:
        "Conducting paper-based or manual assessments is time-consuming, delays feedback for learners, and makes it difficult for educators or organizers to manage question banks and track participant scores remotely.",

      solution:
        "Developed an interactive online quiz platform with a React.js and JavaScript frontend backed by a PHP and Laravel API, allowing creators to build and manage quizzes while participants take assessments remotely and receive instant scorecards.",

      architecture:
        "Built using React.js, JavaScript, and Tailwind CSS for a responsive, interactive user interface, paired with PHP and Laravel on the backend to handle quiz management, question storage, score evaluation, and RESTful API endpoints.",

      features: [
        "Remote quiz creation, editing, and management",
        "Interactive quiz-taking interface for participants",
        "Automated score tracking and instant result generation",
        "Question and answer management via Laravel backend",
        "Fast, responsive UI styled with Tailwind CSS",
        "Component-based frontend built with React.js and JavaScript",
        "RESTful API integration between React frontend and PHP/Laravel backend",
        "Streamlined workflow for faster learning and assessments",
      ],
      screenshots: [],
    },
  },
  {
    id: "docmind-ai",
    title: "DocMind AI",
    description:
      "An intelligent document assistant that lets users upload documents, ask questions in natural language, get accurate answers with source references, and interact through voice commands and spoken responses.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Groq AI",
      "Gemini AI",
    ],

    image: "/docmind-ai.png",
    github: "https://github.com/H123emt/DocMind-AI",
    liveDemo: "https://docmind-ai-sooty.vercel.app/",
    featured: true,
    detailedContent: {
      overview:
        "DocMind AI is a full-stack intelligent document assistant built on the MERN stack and integrated with Groq AI and Gemini AI. It allows users to upload documents, index them into a knowledge base, ask questions in natural language, receive accurate answers with source references, and interact hands-free using voice commands and spoken responses.",

      problem:
        "Searching through lengthy documents and knowledge bases manually is slow and error-prone, and standard chat tools often lack grounded source citations or accessible voice interaction.",

      solution:
        "Built an enterprise-style RAG and voice knowledge workspace where users can upload and index documents, query them in natural language with grounded source references, and converse naturally using voice commands and spoken responses powered by Groq AI and Gemini AI.",

      architecture:
        "Built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Groq AI and Gemini AI integrations for fast natural-language reasoning, document chunking/indexing, source-cited responses, and voice command/response workflows.",

      features: [
        "Document upload, chunking, and knowledge base indexing",
        "Natural language Q&A over uploaded documents",
        "Accurate AI answers with source references",
        "Voice commands and spoken AI responses",
        "Dashboard tracking documents, indexed status, and chat history",
        "Full-stack MERN architecture (MongoDB, Express.js, React.js, Node.js)",
        "Dual AI integration with Groq AI and Gemini AI",
        "Dedicated AI Assistant workspace and conversation history",
      ],
      screenshots: [],
    },
  },
  {
    id: "employee-management",
    title: "Employee Management",
    description:
      "A modern platform for managing employees, attendance, leaves, payroll, and recruitment. Provides role-based dashboards for Super Admin, HR Admin, Managers, and Employees. Streamlines HR operations with centralized employee management and analytics.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
    ],

    image: "/employee-management.png",
    github: "https://github.com/H123emt/Employee-Management",
    liveDemo: "https://frontend-ecru-one-42.vercel.app/login",
    featured: true,
    detailedContent: {
      overview:
        "Employee Management is a full-stack HR and workforce management platform built on the MERN stack and Tailwind CSS. It centralizes employee records, departments, attendance, leave requests, payroll, recruitment, performance, and reporting with dedicated role-based dashboards for Super Admin, HR Admin, Managers, and Employees.",

      problem:
        "Organizations often rely on fragmented tools or manual spreadsheets to track employee records, attendance, leave approvals, payroll, and hiring, creating administrative overhead and limited visibility across teams.",

      solution:
        "Built a unified, role-based employee management platform that streamlines day-to-day HR workflows—offering real-time dashboards, department headcount and attendance tracking, leave approvals, payroll oversight, recruitment, and company announcements in one place.",

      architecture:
        "Developed with React.js and Tailwind CSS for a clean, responsive dashboard UI, backed by Node.js, Express.js, and MongoDB for role-based access control, RESTful APIs, and centralized workforce data storage.",

      features: [
        "Role-based dashboards for Super Admin, HR Admin, Managers, and Employees",
        "Centralized employee and department management",
        "Attendance tracking and leave request approvals",
        "Payroll management and monthly payroll overview",
        "Recruitment, performance tracking, and HR reports",
        "Company announcements and upcoming holidays calendar",
        "Full-stack MERN architecture (MongoDB, Express.js, React.js, Node.js)",
        "Modern, responsive UI styled with Tailwind CSS",
      ],
      screenshots: [],
    },
  },
  {
    id: "sudoku-studio",
    title: "Sudoku Studio",
    description:
      "A classic, distraction-free Sudoku puzzle game featuring multiple difficulty levels (Easy, Medium, Hard, Expert), pencil notes, undo/redo history, hints, mistake tracking, and a live game timer.",

    technologies: [
      "React.js",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],

    image: "/sudoku.jpg",
    github: "https://github.com/H123emt/sudoku",
    liveDemo: null,
    featured: true,
    detailedContent: {
      overview:
        "Sudoku Studio is an interactive, distraction-free Sudoku web application built with React, Tailwind CSS, HTML, and CSS. It offers a clean dark-themed interface with multiple difficulty modes and helpful solving tools for both casual and experienced players.",

      problem:
        "Many online Sudoku games are cluttered with ads, lack essential solving aids like pencil notes and undo/redo history, or offer poor responsiveness across screen sizes.",

      solution:
        "Created a focused, responsive Sudoku game with four difficulty levels (Easy, Medium, Hard, Expert), a pencil-notes mode, undo/redo controls, limited hints, mistake tracking, and remaining-number indicators.",

      architecture:
        "Built with React.js for component-driven board state, move history, and puzzle validation, styled with Tailwind CSS, HTML, and custom CSS for a crisp, responsive 9x9 grid layout.",

      features: [
        "Four difficulty levels: Easy, Medium, Hard, and Expert",
        "Undo, Redo, and Erase move controls",
        "Pencil Notes mode for candidate numbers",
        "Hint system and mistake counter (0/3)",
        "Live timer with pause support",
        "Number pad displaying remaining digit counts",
        "Clean, distraction-free responsive UI with theme toggle",
        "Built with React.js, Tailwind CSS, HTML, and CSS",
      ],
      screenshots: [],
    },
  },
];
