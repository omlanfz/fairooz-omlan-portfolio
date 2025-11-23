export const myProjects = [
  {
    id: 1,
    title: "AMA Laundry Booking System",
    description:
      "A comprehensive laundry service platform featuring a decoupled architecture with a Headless WordPress backend and two distinct React frontends.",
    subDescription: [
      "Architected a Headless WordPress backend to manage content and user's booking data via REST API.",
      "Developed a customer-facing booking wizard (amalaundry.net) using React and Tailwind CSS for a seamless user experience.",
      "Built a secure, dedicated Admin Dashboard (ama-admin.amalaundry.com.au) for efficient order management and logistics.",
      "Implemented a responsive UI allowing users to schedule pickups and track service status effortlessly.",
    ],
    href: "https://amalaundry.net/",
    logo: "",
    image: "/assets/projects/ama-laundry.png", // Make sure to add this image to your assets
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "WordPress",
        path: "/assets/logos/wordpress.svg",
      },
      {
        id: 3,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 4,
        name: "REST API",
        path: "/assets/logos/api.png", // Or use a generic API icon
      },
    ],
  },
  {
    id: 2,
    title: "HouseVal",
    description:
      "A machine learning project that predicts real estate prices based on various features such as location, property characteristics, and total area (sqft).",
    subDescription: [
      "Developed an accurate house price prediction model using a **Gradient Boosting Regressor**.",
      "Engineered a Flask API backend to serve predictions, ensuring scalability and efficient data handling.",
      "Built a user-friendly frontend with HTML, TailwindCSS, and JavaScript for seamless user interaction.",
      "Utilized a real estate dataset sourced from bproperty.com to train and fine-tune the model for the local market.",
      "Aimed to assist buyers, sellers, and real estate professionals in making informed decisions with precise property valuations.",
    ],
    href: "https://house-val-sooty.vercel.app/",
    logo: "",
    image: "/assets/projects/houseval.png",
    tags: [
      {
        id: 1,
        name: "Python",
        path: "/assets/logos/python.svg",
      },
      {
        id: 2,
        name: "Flask",
        path: "/assets/logos/flask.png",
      },
      {
        id: 3,
        name: "Scikit-learn",
        path: "/assets/logos/scikit-learn.png",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 3,
    title: "Authentication & Authorization System",
    description:
      "A secure authentication and authorization system using Auth0 for seamless user management.",
    subDescription: [
      "Integrated Auth0 for authentication, supporting OAuth, JWT, and multi-factor authentication.",
      "Implemented role-based access control (RBAC) for fine-grained user permissions.",
      "Developed a React-based frontend with Tailwind CSS for a sleek user experience.",
      "Connected to a secure SQLite database for user data storage.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/auth-system.jpg",
    tags: [
      {
        id: 1,
        name: "Auth0",
        path: "/assets/logos/auth0.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "SQLite",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 4,
    title: "Blazor Web App",
    description:
      "A modern, interactive web application built with Blazor WebAssembly and .NET Core.",
    subDescription: [
      "Developed a fully interactive Single Page Application (SPA) using Blazor WebAssembly.",
      "Implemented API interactions using .NET Core for a robust backend.",
      "Designed responsive UI components with Tailwind CSS for an enhanced UX.",
      "Integrated SQLite for efficient client-side database storage.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/blazor-app.jpg",
    tags: [
      {
        id: 1,
        name: "Blazor",
        path: "/assets/logos/blazor.svg",
      },
      {
        id: 2,
        name: ".NET Core",
        path: "/assets/logos/dotnetcore.svg",
      },
      {
        id: 3,
        name: "SQLite",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 5,
    title: "C++ Game Engine",
    description:
      "A lightweight C++ game engine designed for 2D and 3D game development.",
    subDescription: [
      "Built a powerful rendering engine using OpenGL and C++.",
      "Developed a physics engine with collision detection and particle effects.",
      "Implemented a scripting system for easy game customization.",
      "Optimized performance with multi-threading and efficient memory management.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/game-engine.jpg",
    tags: [
      {
        id: 1,
        name: "C++",
        path: "/assets/logos/cplusplus.svg",
      },
      {
        id: 2,
        name: "C#",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 3,
        name: "Git",
        path: "/assets/logos/git.svg",
      },
      {
        id: 4,
        name: "Microsoft",
        path: "/assets/logos/microsoft.svg",
      },
    ],
  },
  {
    id: 6,
    title: "WordPress Custom Theme",
    description:
      "A fully customizable WordPress theme optimized for performance and SEO.",
    subDescription: [
      "Developed a responsive WordPress theme using HTML5, CSS3, and JavaScript.",
      "Integrated Tailwind CSS for modern styling and UI enhancements.",
      "Optimized SEO and page speed using Vite.js for fast builds.",
      "Implemented custom widgets and plugin compatibility for extended functionality.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/wordpress-theme.jpg",
    tags: [
      {
        id: 1,
        name: "WordPress",
        path: "/assets/logos/wordpress.svg",
      },
      {
        id: 2,
        name: "HTML5",
        path: "/assets/logos/html5.svg",
      },
      {
        id: 3,
        name: "CSS3",
        path: "/assets/logos/css3.svg",
      },
      {
        id: 4,
        name: "Vite.js",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 7,
    title: "Online Learning Platform",
    description:
      "A web application that allows users to enroll in courses, watch video lectures, and take quizzes.",
    subDescription: [
      "Built using Blazor WebAssembly for a seamless SPA experience.",
      "Implemented video streaming with Azure Media Services.",
      "Added a quiz system with dynamic question generation and real-time grading.",
      "Integrated Stripe API for secure payment processing.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/elearning.jpg",
    tags: [
      {
        id: 1,
        name: "Blazor",
        path: "/assets/logos/blazor.svg",
      },
      {
        id: 2,
        name: "Azure",
        path: "/assets/logos/azure.svg",
      },
      {
        id: 3,
        name: "Stripe",
        path: "/assets/logos/stripe.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/ali-sanati/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ali.sanatidev/reels/",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "B.Sc. in Computer Science & Engineering",
    job: "North South University, Dhaka",
    date: "2021-2025",
    contents: [
      "My academic journey wasn’t just about textbooks, it was a bootcamp in discipline, persistence, and creative problem-solving.",
      "Late-night assignments taught me resilience, group projects shaped my teamwork, and coding challenges sharpened my focus.",
      "These lessons became the foundation of my career: balancing precision with creativity, and always chasing growth through learning.",
    ],
  },
  {
    title: "Front-End Developer",
    job: "EmarketUp",
    date: "2024-2025",
    contents: [
      "Obsessed with pixel-perfect detail, I built responsive web interfaces with React, Tailwind CSS, and JavaScript.",
      "Every component was crafted not just to work, but to feel effortless.",
      "My drive for precision made collaboration with designers and back-end teams seamless, turning concepts into smooth, polished user experiences that delighted end-users.",
    ],
  },
  {
    title: "Coding Instructor",
    job: "Codingal",
    date: "2025-Present",
    contents: [
      "I discovered how much fun coding can be when shared with others.",
      "From Python basics to AI/ML concepts, I turned technical lessons into exciting, story-driven projects kids actually enjoyed.",
      "My classes weren’t just about syntax, they were about sparking curiosity, celebrating “aha!” moments, and making every student feel like a problem-solving hero!",
    ],
  },
];
export const reviews = [
  {
    name: "Dr. Shafin R",
    username: "Assistant Professor",
    body: "Omlan has consistently demonstrated exceptional skills in AI and Machine Learning. His work on projects such as QuakeSense and PhytoScan showcased both innovation and technical depth.",
    img: "https://robohash.org/shafinrahman",
  },
  {
    name: "Dr. Atiqur R",
    username: "Professor",
    body: "I had the pleasure of teaching Omlan during his CSE studies. He was highly motivated, hardworking, and showed a strong grasp of web development and software engineering concepts.",
    img: "https://robohash.org/intisarnaheen",
  },
  {
    name: "Team Lead",
    username: "EmarketUp",
    body: "At EmarketUp, Omlan proved himself as a dedicated front-end developer. His ability to quickly adapt to modern frameworks like React and Next.js brought real value to our projects.",
    img: "https://robohash.org/emarketup",
  },
  {
    name: "Product Manager",
    username: "EmarketUp",
    body: "Omlan quickly became a key contributor to our product development team. His front-end skills and ability to collaborate effectively made a significant impact on delivering user-friendly and scalable solutions.",
    img: "https://robohash.org/sarahahmed",
  },
  {
    name: "Faisal M",
    username: "Colleague (AI Research)",
    body: "Working with Omlan on AI-driven prediction systems was an excellent experience. His implementation of TensorFlow models for earthquake prediction was impressive and reliable.",
    img: "https://robohash.org/alice",
  },
  {
    name: "Tasnim R",
    username: "Colleague (Web Development)",
    body: "Omlan’s expertise in full-stack web development, especially with React.js, Node.js, and Firebase, makes him stand out. His attention to detail and clean code structure are remarkable.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Anju M",
    username: "Project Partner",
    body: "During our collaboration on PhytoScan, Omlan was instrumental in designing and deploying the system. His practical approach and problem-solving mindset ensured the project’s success.",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Maliha S",
    username: "Research Collaborator",
    body: "His contributions to building intelligent systems were invaluable. Omlan not only writes efficient code but also brings creative solutions to complex AI challenges.",
    img: "https://robohash.org/eve",
  },
];
