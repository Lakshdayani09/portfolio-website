/**
 * Portfolio Data — Laksh Dayani
 * Single source of truth for every section, project, link, and placeholder slot.
 *
 * HOW TO UPDATE PLACEHOLDERS:
 * - Replace any URL string that is empty ("") with your real URL.
 * - Drop your photo at `assets/headshot.jpg` and set `headshotUrl: "assets/headshot.jpg"`.
 * - Drop your PDF resume at `assets/Laksh_Dayani_Resume.pdf` and set `resumePdfUrl: "assets/Laksh_Dayani_Resume.pdf"`.
 * - Demo video links (`links.demoVideo`) are left as clean placeholder slots until videos are ready.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Laksh Dayani",
    initials: "LD",
    rolePill: "AI Agent & Automation Engineer",
    heroPrefix: "Hi, I'm Laksh — ",
    heroHighlight: "an AI agent & automation engineer.",
    location: "Surat, Gujarat, India",
    email: "Lakshdayani@gmail.com",
    phone: "+917778848349",
    phoneDisplay: "+91 7778848349",
    headshotUrl: "assets/headshot.jpg",
    resumePdfUrl: "", // e.g. "assets/Laksh_Dayani_Resume.pdf"
    objective:
      "Computer Engineering graduate with hands-on Python, Django and Android development experience and a good grounding in data structures and problem solving, with a deployed RAG-based resume analyzer and a voice desk AI agent in progress. Seeking an AI Agent & Automation Engineer role to build reliable automation for real business problems.",
    aboutTitle: "Engineer building reliable AI automation & systems.",
    aboutParagraphs: [
      "Computer Engineering graduate with hands-on Python, Django and Android development experience and a good grounding in data structures and problem solving, with a deployed RAG-based resume analyzer and a voice desk AI agent in progress. Seeking an AI Agent & Automation Engineer role to build reliable automation for real business problems.",
      "Across PD Avenue pvt ltd and Marquee Solution in Surat, Gujarat, I have built web applications with Python and Django and maintained live production Android applications—including the GoldiCash Reward App—integrating RESTful APIs with Retrofit and optimizing performance and security with ProGuard.",
      "Today I focus on production-ready AI agents and retrieval pipelines: deterministic booking guardrails in code for bilingual voice receptionists (Vaani Desk), and containerized RAG evaluation APIs powered by Gemini, ChromaDB, FastAPI, Docker, and Render."
    ],
    highlights: [
      {
        title: "2 companies",
        subtitle:
          "Worked across PD Avenue pvt ltd (Android / live production apps) and Marquee Solution (Python / Django web apps)."
      },
      {
        title: "7 projects",
        subtitle:
          "5 core résumé projects (RAG API, bilingual voice AI agent, LSTM sign recognition, live Android apps) + 2 AI/Python GitHub projects."
      },
      {
        title: "B.tech · 8.46 CGPA",
        subtitle:
          "Computer Engineering graduate from Charotar University of Science and Technology, seeking AI Agent & Automation Engineer roles."
      }
    ],
    links: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/laksh-dayani/",
        placeholderHint: "Add your LinkedIn URL in data.js"
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/Lakshdayani09",
        placeholderHint: "Add your GitHub URL in data.js"
      },
      {
        id: "leetcode",
        label: "LeetCode",
        url: "", // PLACEHOLDER: e.g. "https://leetcode.com/u/your-username"
        placeholderHint: "Add your LeetCode URL in data.js"
      }
    ]
  },

  education: [
    {
      institution: "Charotar University of Science and Technology",
      degree: "B.tech Computer Engineering",
      dates: "Oct 2020 – May 2024",
      score: "CGPA: 8.46",
      location: "Changa, Anand, Gujarat"
    },
    {
      institution: "Kushal Vidhyabhavan",
      degree: "H.S.C",
      dates: "March - 2020",
      score: "JEE Mains: 95%",
      location: "Surat, Gujarat"
    }
  ],

  experience: [
    {
      role: "Mobile Application Developer",
      company: "PD Avenue pvt ltd",
      location: "Surat, Gujarat",
      dates: "Aug 2025 - July 2026",
      bullets: [
        "Worked as an Android Developer on multiple live production applications, including the GoldiCash Reward App.",
        "Developed and maintained Android apps using Java, integrating RESTful APIs with Retrofit for real-time data handling.",
        "Collaborated with backend and QA teams to implement new features, fix bugs, and improve overall app stability.",
        "Optimized app performance and security using ProGuard, efficient API calls, and memory management best practices.",
        "Gained hands-on experience in end-to-end app development, deployment, and post-release support."
      ],
      skills: [
        "Android",
        "Java",
        "RESTful APIs",
        "Retrofit",
        "ProGuard",
        "Memory Management",
        "Deployment & Support"
      ]
    },
    {
      role: "Software Developer",
      company: "Marquee Solution",
      location: "Surat, Gujarat",
      dates: "May 2024 - June 2025",
      bullets: [
        "Developed web applications using Python and the Django framework."
      ],
      skills: ["Python", "Django", "Web Applications"]
    }
  ],

  projects: [
    {
      id: "vaani-desk",
      title: "Vaani Desk",
      category: "AI & ML",
      badge: "In Progress",
      summary:
        "Voice AI receptionist that answers business queries and books, reschedules and cancels appointments in English and Hindi, with deterministic booking guardrails kept in code.",
      tech: [
        "Python",
        "Gemini",
        "Function Calling",
        "edge-tts",
        "SQLite",
        "JavaScript"
      ],
      bullets: [
        "Building a voice AI receptionist that answers business queries and books, reschedules and cancels appointments in English and Hindi.",
        "Kept booking rules in code: changes are saved only after the caller confirms, and unsaved “booked” claims from the model are blocked.",
        "Created a web studio to configure agents for clinics, salons and restaurants, with hands-free voice detection, interruption, sentence-by-sentence audio replies and call analytics.",
        "Wrote 12 offline tests covering booking rules, database transactions and the voice pipeline."
      ],
      metrics: [
        { value: "12", label: "Offline tests" },
        { value: "EN & HI", label: "Bilingual voice" },
        { value: "3", label: "Studio verticals" }
      ],
      links: {
        github: "https://github.com/Lakshdayani09/VaaniDesk-Agent",
        liveApi: "", // Optional live studio URL
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "resume-rag-analyzer",
      title: "Resume RAG Analyzer",
      category: "AI & ML",
      badge: "Live API",
      summary:
        "Deployed RAG API that evaluates PDF resumes against a job description with structured extraction, ChromaDB retrieval, evidence citations, side-by-side ranking, and Docker/Render deployment.",
      tech: [
        "Python",
        "FastAPI",
        "Gemini",
        "ChromaDB",
        "PyMuPDF",
        "Pydantic",
        "Docker",
        "Render"
      ],
      bullets: [
        "Built and deployed a RAG API that evaluates PDF resumes against a job description, helping recruiters compare candidates faster.",
        "Extracts structured profiles with PyMuPDF and Gemini, then retrieves the most relevant resume sections from ChromaDB to ground each evaluation.",
        "Returns fit level, matched evidence, missing requirements and source citations, and ranks multiple candidates side by side.",
        "Added input validation and a 6-scenario regression evaluation suite; packaged the service with Docker and deployed into Render."
      ],
      metrics: [
        { value: "6", label: "Regression tests" },
        { value: "Live API", label: "Render deploy" },
        { value: "Docker", label: "Containerized" }
      ],
      links: {
        github: "https://github.com/Lakshdayani09/Rag-resume-analyzer",
        liveApi: "https://resume-rag-api-xz8z.onrender.com/docs",
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "sign-language-recognition",
      title: "Sign Language Recognition System",
      category: "AI & ML",
      badge: "",
      summary:
        "LSTM sequence model recognizing signs from MediaPipe hand and body landmarks to bridge the communication gap between deaf people and those who do not know sign language.",
      tech: ["Python", "TensorFlow", "LSTM", "MediaPipe"],
      bullets: [
        "Built an LSTM model that recognizes signs from landmarks extracted with MediaPipe.",
        "Addresses the communication gap between deaf people and those who do not know sign language."
      ],
      metrics: [
        { value: "LSTM", label: "Sequence model" },
        { value: "MediaPipe", label: "Landmarks" }
      ],
      links: {
        github: "https://github.com/Lakshdayani09/Sign-Language-Recognition-System",
        liveApi: "",
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "stock-market-predictions",
      title: "Stock Market Predictions",
      category: "AI & ML",
      badge: "GitHub",
      summary:
        "Django & scikit-learn web app that fetches live market data with yfinance, visualizes interactive Plotly candlestick charts, and forecasts stock trends with Linear Regression.",
      tech: [
        "Python",
        "Django",
        "scikit-learn",
        "yfinance",
        "Plotly",
        "Pandas",
        "NumPy",
        "SQLite",
        "Gunicorn"
      ],
      bullets: [
        "Built a machine learning web application to analyze historical stock market data and predict multi-day price trends using Linear Regression.",
        "Integrated live ticker downloads via yfinance with interactive Plotly candlestick and forecast charts with range sliders.",
        "Added ticker validation, search, confidence score reporting, QR code generation, and Gunicorn/Procfile deployment configuration."
      ],
      metrics: [
        { value: "Django", label: "Web app" },
        { value: "Linear Reg.", label: "Forecasting" },
        { value: "Plotly", label: "Live charts" }
      ],
      links: {
        github: "https://github.com/Lakshdayani09/Stock-Market-Predictions",
        liveApi: "",
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "3d-model-construction",
      title: "3D Model Construction Model",
      category: "AI & ML",
      badge: "GitHub",
      summary:
        "Deep learning Jupyter Notebook pipeline reconstructing 3D human meshes from a single 2D image using PIFuHD, OpenCV pose preprocessing, PyTorch, and FFmpeg video rendering.",
      tech: [
        "Python",
        "Jupyter Notebook",
        "PyTorch",
        "PIFuHD",
        "OpenCV",
        "NumPy",
        "FFmpeg"
      ],
      bullets: [
        "Developed a machine learning-based system to reconstruct 3D models from 2D images using deep learning techniques and computer vision algorithms.",
        "Implemented preprocessing and cropping using a MobileNet human pose estimation checkpoint to extract keypoints before 3D inference.",
        "Ran the pretrained PIFuHD model in PyTorch and rendered output .obj meshes into MP4 turntable videos using FFmpeg."
      ],
      metrics: [
        { value: "PIFuHD", label: "2D → 3D" },
        { value: "PyTorch", label: "Deep learning" },
        { value: "OpenCV", label: "Pose crop" }
      ],
      links: {
        github: "https://github.com/Lakshdayani09/3D-Model-Construction-Model",
        liveApi: "",
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "goldicash-app",
      title: "GoldiCash App",
      category: "Android",
      badge: "Production",
      summary:
        "Live rewards platform featuring REST API integration, modular Android architecture, and ProGuard optimization.",
      tech: ["Android", "Retrofit", "ProGuard"],
      bullets: [
        "Built a rewards platform with REST API integration and a modular architecture."
      ],
      metrics: [
        { value: "REST API", label: "Retrofit" },
        { value: "ProGuard", label: "Optimized" },
        { value: "Modular", label: "Architecture" }
      ],
      links: {
        github: "", // PLACEHOLDER: GitHub repo URL (or Play Store link)
        liveApi: "",
        demoVideo: "" // Demo video coming soon
      }
    },
    {
      id: "myastrotalk-app",
      title: "MyAstroTalk App",
      category: "Android",
      badge: "",
      summary:
        "Astrology consultation Android application built with Kotlin, MVVM architecture, and real-time Socket chat between users and astrologers.",
      tech: ["Kotlin", "MVVM", "Socket"],
      bullets: [
        "Developed an astrology consultation app with real-time chat between users and astrologers."
      ],
      metrics: [
        { value: "Real-time", label: "Socket chat" },
        { value: "MVVM", label: "Architecture" }
      ],
      links: {
        github: "", // PLACEHOLDER: GitHub repo URL
        liveApi: "",
        demoVideo: "" // Demo video coming soon
      }
    }
  ],

  skills: [
    {
      category: "AI / ML",
      items: [
        "RAG",
        "Gemini API",
        "Embeddings",
        "Vector Search",
        "AI Agents",
        "Function Calling",
        "STT/TTS",
        "TensorFlow",
        "LSTM",
        "MediaPipe",
        "Pandas"
      ]
    },
    {
      category: "Languages",
      items: ["Python", "Java", "Kotlin", "C", "C++", "JavaScript", "HTML", "CSS"]
    },
    {
      category: "Backend",
      items: ["FastAPI", "Django", "REST API integration", "Socket"]
    },
    {
      category: "Databases",
      items: ["ChromaDB", "SQLite", "MongoDB", "SQL"]
    },
    {
      category: "Dev Tools",
      items: [
        "Docker",
        "Render",
        "Vercel",
        "VS Code",
        "PyCharm",
        "Jupyter Notebook",
        "Android Studio",
        "Kali Linux"
      ]
    },
    {
      category: "OS",
      items: ["Windows", "Linux"]
    }
  ],

  certifications: [
    {
      title: "Programming for Everybody(Getting Started with Python)",
      kind: "Certification",
      url: "" // PLACEHOLDER: optional certificate verification link
    },
    {
      title: "Google Cybersecurity",
      kind: "Certification",
      url: "" // PLACEHOLDER: optional certificate verification link
    },
    {
      title: "Coursera Cybersecurity certificate",
      kind: "Certification",
      url: "" // PLACEHOLDER: optional certificate verification link
    }
  ],

  achievements: [
    {
      title: "Smart India Hackathon",
      meta: "University level",
      description:
        'I have participated in "Smart India Hackathon" at University level.'
    },
    {
      title: "Hackathon of Geeks for Geeks",
      meta: "Participant",
      description: 'I have participated in "Hackathon" of Geeks for Geeks.'
    }
  ],

  suggestedPrompts: [
    "Tell me about Vaani Desk & its guardrails",
    "How does Resume RAG Analyzer work?",
    "What is Laksh's work experience?",
    "List all skills, certifications & hackathons"
  ]
};
