// Resume data for G. Prawin Krishnan
// Edit `links.linkedin` and `links.github` with your full profile URLs when deploying.

window.PORTFOLIO_DATA = {
  profile: {
    name: "G. Prawin Krishnan",
    initials: "PK",
    location: "Salem, Tamil Nadu",
    phone: "+91 9345809191",
    email: "prawinkrish1705@gmail.com",
    degree: "B.E. in Computer Science and Engineering",
    institution: "Sona College of Technology, Salem (Anna University)",
    period: "2024 – 2028",
    cgpa: "7.11 / 10",
    coursework: [
      "Data Structures",
      "DBMS",
      "Operating Systems",
      "Machine Learning",
      "Computer Networks"
    ],
    summary:
      "Pre-final-year Computer Science and Engineering student with hands-on experience in Python, SQL and Machine Learning. Built an AI-based agricultural advisory platform combining RAG, machine-learning models and a multi-agent design, and worked as a Python backend intern using Django and Flask. Active hackathon participant and student club leader, seeking a software or ML engineering role to apply backend and machine-learning skills to real problems.",
    links: {
      linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
      github: ""    // e.g. "https://github.com/your-handle"
    }
  },

  roles: [
    {
      id: "ml",
      label: "ML & Agentic AI Engineer",
      headline: "Building deterministic ML pipelines & governed multi-agent systems.",
      focusSkill: "RAG",
      highlightSkills: ["Python", "scikit-learn", "Pandas", "Random Forest", "KNN", "Naive Bayes", "CNN (VGG-16)", "RAG"]
    },
    {
      id: "backend",
      label: "Python Backend Developer",
      headline: "Designing reliable APIs and SQL-backed services with Django & Flask.",
      focusSkill: "Django",
      highlightSkills: ["Python", "SQL", "Django", "Flask", "Git", "GitHub"]
    },
    {
      id: "fullstack",
      label: "Full-Stack & Hybrid Builder",
      headline: "Connecting AI models, web interfaces, and sensor-driven hardware systems.",
      focusSkill: "HTML",
      highlightSkills: ["Python", "C", "SQL", "HTML", "CSS", "VS Code"]
    }
  ],

  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", note: "Backend services, ML models, multi-agent orchestration" },
        { name: "C", note: "Systems & embedded hybrid prototypes" },
        { name: "SQL", note: "Relational schemas, PostgreSQL (pgvector), timetable DB" }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Django", note: "Python backend internship & web applications" },
        { name: "Flask", note: "Lightweight APIs & ML model serving" }
      ]
    },
    {
      category: "ML / Data",
      items: [
        { name: "scikit-learn", note: "Crop recommendation & predictive modeling" },
        { name: "Pandas", note: "Data preprocessing & feature engineering" },
        { name: "Random Forest", note: "Ensemble classification & tabular ML" },
        { name: "KNN", note: "Nearest-neighbor recommendation prototyping" },
        { name: "Naive Bayes", note: "Gaussian Naive Bayes crop advisory" },
        { name: "CNN (VGG-16)", note: "Image-based crop disease diagnosis" },
        { name: "RAG", note: "pgvector retrieval & institutional scheme guidance" }
      ]
    },
    {
      category: "Web / Tools",
      items: [
        { name: "HTML", note: "Semantic web dashboards & UI interfaces" },
        { name: "CSS", note: "Responsive styling & interactive layouts" },
        { name: "Git", note: "Version control & collaborative workflows" },
        { name: "GitHub", note: "Repository hosting & hackathon collaboration" },
        { name: "VS Code", note: "Primary development environment" }
      ]
    }
  ],

  kappanArchitecture: [
    {
      step: "01",
      name: "Multimodal Intake",
      badge: "Voice & Chat",
      summary:
        "Reachable by smallholder farmers via IVR voice calls, WhatsApp, and Telegram across five languages.",
      components: ["IVR Voice Calls", "WhatsApp Bot", "Telegram Bot", "5 Languages (TA, HI, BN, MR, EN)"]
    },
    {
      step: "02",
      name: "Query Parsing",
      badge: "NLU Layer",
      summary:
        "Normalizes multilingual voice/text inputs, extracts crop, location, symptom, and scheme intent before routing.",
      components: ["Language Detection", "Intent Extraction", "Entity Normalization"]
    },
    {
      step: "03",
      name: "Intelligent Routing",
      badge: "Multi-Agent Router",
      summary:
        "Separates deterministic ML predictions from generative reasoning so numerical and diagnostic decisions stay verifiable.",
      components: ["Deterministic Tool Dispatch", "RAG Pipeline Trigger", "Scheme Guidance Track"]
    },
    {
      step: "04",
      name: "ML, Geospatial & RAG Core",
      badge: "Hybrid Intelligence",
      summary:
        "Combines pgvector RAG and institutional scheme guidance with Gaussian Naive Bayes, Random Forest, KNN, VGG-16, and ordinary kriging.",
      components: [
        "PostgreSQL (pgvector)",
        "Gaussian Naive Bayes / RF / KNN",
        "VGG-16 Crop Disease Diagnosis",
        "Ordinary Kriging Field Estimates"
      ]
    },
    {
      step: "05",
      name: "Reviewer & Governance Gate",
      badge: "Safety Check",
      summary:
        "Every generated answer is audited against a geospatial knowledge graph for relevance, faithfulness, and uncertainty before delivery.",
      components: ["Reviewer/Governance Agent", "Geospatial Knowledge Graph", "Relevance & Faithfulness Audit", "Uncertainty Check"]
    }
  ],

  kappanLanguages: [
    {
      code: "EN",
      name: "English",
      channel: "WhatsApp / Telegram / IVR",
      samplePrompt: "\"Leaves on my paddy crop show brown spots. What should I check?\"",
      samplePipeline: "Intake (EN) → VGG-16 Disease Check + Kriging Soil Context → RAG Mitigation → Governance Verified"
    },
    {
      code: "TA",
      name: "தமிழ் (Tamil)",
      channel: "IVR Voice & WhatsApp",
      samplePrompt: "\"என் நெல் பயிரில் இலைகளில் பழுப்பு புள்ளிகள் உள்ளன. என்ன செய்ய வேண்டும்?\"",
      samplePipeline: "Intake (TA) → Parsing → VGG-16 + Scheme Guidance → Governance Verified"
    },
    {
      code: "HI",
      name: "हिन्दी (Hindi)",
      channel: "IVR Voice & WhatsApp",
      samplePrompt: "\"मेरी धान की फसल की पत्तियों पर भूरे धब्बे हैं। मुझे क्या करना चाहिए?\"",
      samplePipeline: "Intake (HI) → Parsing → ML + RAG Advisory → Governance Verified"
    },
    {
      code: "BN",
      name: "বাংলা (Bengali)",
      channel: "Telegram & IVR",
      samplePrompt: "\"আমার ধানের পাতায় বাদামী দাগ দেখা যাচ্ছে। করণীয় কী?\"",
      samplePipeline: "Intake (BN) → Parsing → Disease Diagnosis + Kriging → Governance Verified"
    },
    {
      code: "MR",
      name: "मराठी (Marathi)",
      channel: "WhatsApp & IVR",
      samplePrompt: "\"माझ्या भात पिकाच्या पानांवर तपकिरी ठिपके आहेत. काय उपाय करावा?\"",
      samplePipeline: "Intake (MR) → Parsing → Deterministic ML + RAG → Governance Verified"
    }
  ],

  projects: [
    {
      id: "kappan-ai",
      featured: true,
      title: "Kappan AI: Agricultural Advisory Platform",
      type: "AI/ML & Agentic AI",
      filterGroup: "agentic",
      subtitle: "Five-layer multi-agent advisory system for smallholder farmers",
      tech: ["Python", "scikit-learn", "VGG-16", "RAG", "PostgreSQL (pgvector)", "WhatsApp / Telegram / IVR"],
      highlights: [
        "Designed a voice-first and chat-first advisory platform reachable through IVR calls, WhatsApp, and Telegram in five languages (Tamil, Hindi, Bengali, Marathi, English).",
        "Architected a five-layer, multi-agent core covering intake, parsing, routing, RAG-based answers, and institutional scheme guidance, keeping deterministic ML tools separate from generative reasoning.",
        "Prototyped crop recommendation using Gaussian Naive Bayes, Random Forest, and KNN, VGG-16-based crop disease diagnosis, and ordinary kriging for location-aware field estimates.",
        "Added a Reviewer/Governance agent and a geospatial knowledge graph so every response is checked for relevance, faithfulness, and uncertainty before it reaches the farmer."
      ]
    },
    {
      id: "kappan-agentic",
      featured: false,
      title: "Kappan: Agentic AI for Farmers",
      type: "AI/ML and Agentic AI Model",
      filterGroup: "agentic",
      subtitle: "Agentic AI foundation for farmer-centric decision support",
      tech: ["Python", "RAG", "Agentic AI", "scikit-learn"],
      highlights: [
        "Academic foundation exploring agentic AI reasoning workflows tailored to agricultural advisory tasks.",
        "Served as the research precursor to the full five-layer Kappan AI platform."
      ]
    },
    {
      id: "malemeet",
      featured: false,
      title: "MaleMeet: AI-Based Smart Body Detection and Requirement Monitoring System",
      type: "Agentic AI and Machine Learning with Full Stack",
      filterGroup: "agentic",
      subtitle: "Intelligent body detection paired with agentic monitoring and web interface",
      tech: ["Python", "Machine Learning", "Agentic AI", "Full Stack", "HTML", "CSS"],
      highlights: [
        "Combines computer vision / ML-based body detection with an agentic monitoring layer.",
        "Integrated into a full-stack web application for tracking and requirement monitoring."
      ]
    },
    {
      id: "resqroute",
      featured: false,
      title: "AI ResQRoute: Smart Ambulance Booking and Tracking System",
      type: "AI/ML with Full Stack",
      filterGroup: "fullstack",
      subtitle: "AI-assisted emergency ambulance dispatch and live tracking platform",
      tech: ["Python", "AI/ML", "Full Stack", "HTML", "CSS", "SQL"],
      highlights: [
        "Pairs AI/ML routing intelligence with a full-stack booking and tracking workflow.",
        "Built for rapid emergency dispatch and real-time status visibility."
      ]
    },
    {
      id: "keralan",
      featured: false,
      title: "Keralan: Smart Ticket Booking and Crowd Management App",
      type: "AI/ML with Full Stack",
      filterGroup: "fullstack",
      subtitle: "Smart ticketing paired with AI/ML crowd flow management",
      tech: ["Python", "AI/ML", "Full Stack", "HTML", "CSS", "SQL"],
      highlights: [
        "Combines ticket booking workflows with AI/ML-driven crowd estimation and management.",
        "Designed to reduce congestion and streamline visitor scheduling."
      ]
    },
    {
      id: "groundwater",
      featured: false,
      title: "Groundwater Prediction Dashboard / Website",
      type: "AI/ML Model and Full Stack combined",
      filterGroup: "fullstack",
      subtitle: "Interactive predictive analytics dashboard for groundwater estimation",
      tech: ["Python", "scikit-learn", "Pandas", "Full Stack", "HTML", "CSS"],
      highlights: [
        "Integrates predictive AI/ML modeling with a full-stack dashboard interface.",
        "Visualizes groundwater trends and model forecasts for accessible exploration."
      ]
    },
    {
      id: "timetable-system",
      featured: false,
      title: "Smart Timetable Management System",
      type: "Full Stack with SQL database",
      filterGroup: "fullstack",
      subtitle: "Relational SQL-backed academic scheduling platform",
      tech: ["SQL", "Full Stack", "HTML", "CSS", "Django", "Flask"],
      highlights: [
        "Full-stack scheduling application backed by a structured SQL database.",
        "Manages timetable generation, constraints, and academic records."
      ]
    },
    {
      id: "speed-controller",
      featured: false,
      title: "AI-Based Speed Controller and Accident Prevention System",
      type: "Hybrid Model",
      filterGroup: "hybrid",
      subtitle: "Hybrid hardware-software safety system for intelligent speed regulation",
      tech: ["C", "Python", "AI/ML", "Hybrid Model"],
      highlights: [
        "Hybrid model combining embedded/sensor concepts with intelligent speed regulation.",
        "Related research on Dual Mode Speed Detection using GPS and Hall Sensor won 1st Prize at Dakshaa T26, KSRCT."
      ]
    },
    {
      id: "womens-safety-ring",
      featured: false,
      title: "Women’s Safety Ring",
      type: "Hybrid Model",
      filterGroup: "hybrid",
      subtitle: "Wearable hybrid safety prototype",
      tech: ["C", "Hybrid Model"],
      highlights: [
        "Compact wearable hybrid model engineered for rapid personal safety alerting."
      ]
    },
    {
      id: "health-monitoring",
      featured: false,
      title: "Health Monitoring Device",
      type: "Hybrid Model",
      filterGroup: "hybrid",
      subtitle: "Hybrid physiological monitoring prototype",
      tech: ["C", "Hybrid Model"],
      highlights: [
        "Hybrid hardware-software system designed for continuous health parameter tracking."
      ]
    },
    {
      id: "smart-calculator",
      featured: false,
      title: "Smart Calculator",
      type: "Java backend processing",
      filterGroup: "backend",
      subtitle: "Server-side expression processing application",
      tech: ["Java", "Backend"],
      highlights: [
        "Implements structured Java backend processing for calculation operations."
      ]
    }
  ],

  experience: [
    {
      role: "Python Backend Developer Intern",
      org: "Internz Learn",
      period: "Nov 2024 – Dec 2024",
      type: "Internship",
      details: [
        "Worked on backend development with the Django and Flask frameworks in Python.",
        "Earned the Internship Completion Certificate from Internz Learn (2024)."
      ],
      tags: ["Python", "Django", "Flask", "Backend"]
    }
  ],

  certifications: [
    {
      title: "Internship Completion Certificate",
      issuer: "Internz Learn",
      year: "2024",
      category: "Experience"
    },
    {
      title: "Design Thinking and Primer",
      issuer: "NPTEL",
      year: "Academic",
      category: "NPTEL"
    },
    {
      title: "Design and Implementation of Algorithms",
      issuer: "NPTEL",
      year: "Academic",
      category: "NPTEL"
    },
    {
      title: "Design Thinking, Edge Computing, Big Data, Cyber Security, Cloud Computing and IoT",
      issuer: "NASSCOM",
      year: "Industry",
      category: "NASSCOM"
    },
    {
      title: "AI Skill Passport Certification",
      issuer: "EY",
      year: "Industry",
      category: "AI & Cloud"
    },
    {
      title: "TCS iON Certificate",
      issuer: "NASSCOM",
      year: "Industry",
      category: "NASSCOM"
    }
  ],

  achievements: {
    hackathons: [
      {
        title: "Smart India Hackathon 2025 & 2026 (College Level)",
        badge: "Participant",
        date: "2025 – 2026",
        detail: "Competed in consecutive college-level rounds of India's flagship national innovation hackathon."
      },
      {
        title: "TN-IMPACT Industrial Hackathon",
        badge: "Participant",
        date: "Industrial Track",
        detail: "Built applied solutions addressing real-world industrial problem statements."
      },
      {
        title: "Sona Techcathon & Innovex Project Expo",
        badge: "Participant & Exhibitor",
        date: "Campus Expo",
        detail: "Showcased engineering prototypes and applied software/hardware builds."
      },
      {
        title: "Threads'25 – National Level Technical Symposium",
        badge: "Participant",
        date: "28 Feb 2025",
        detail: "Participated at Sona College of Technology's national-level technical symposium."
      }
    ],
    prizes: [
      {
        title: "1st Prize — Paper Presentation (Dakshaa T26, KSRCT)",
        badge: "1st Place",
        date: "13 Feb 2026",
        detail: "Presented 'Dual Mode Speed Detection using GPS and Hall Sensor'; also exhibited at BotXhibit."
      },
      {
        title: "1st Prize (Model Making) & 3rd Prize (Multimedia Presentation)",
        badge: "1st & 3rd Place",
        date: "National Science Day 2025",
        detail: "Won dual podium finishes; also participated in Paper Presentation and Just A Minute."
      },
      {
        title: "Prize Winner — Literary League 2025 & Kalai Vizha 2024 / 2025",
        badge: "Prize Winner",
        date: "2024 – 2025",
        detail: "Won prizes in Literary League 2025 (The English Club) and multiple Tamil literary events at Kalai Vizha."
      },
      {
        title: "Certificate of Merit — Speak for India (Tamil Nadu Edition)",
        badge: "District Round Merit",
        date: "2024–25 & 2025–26",
        detail: "Awarded by Federal Bank in the district round of the state-level inter-collegiate debate."
      }
    ],
    speeches: [
      {
        topic: "Nindraseir Nedumaran",
        forum: "Sona Student Speakers Forum",
        year: "2024",
        theme: "History & Heritage"
      },
      {
        topic: "Tirpur Kumaran",
        forum: "Sona Student Speakers Forum",
        year: "2024",
        theme: "Patriotism & Courage"
      },
      {
        topic: "Truthful Thoughts",
        forum: "Sona Student Speakers Forum",
        year: "2024",
        theme: "Philosophy & Values"
      },
      {
        topic: "Neurallink",
        forum: "Sona Student Speakers Forum",
        year: "2024",
        theme: "Emerging Neurotech"
      },
      {
        topic: "Lal Bahadur Sastri",
        forum: "Sona Student Speakers Forum",
        year: "2024",
        theme: "Leadership & Integrity"
      }
    ],
    leadership: [
      {
        role: "Secretary, Dexter's Club",
        highlight: "Organised 'Curicorn' (~280 participants) & 'IPL Auction' (~90 participants)",
        detail: "Led club planning, logistics, and execution for high-turnout student events totaling 370+ participants."
      },
      {
        role: "Organiser, Tamil Mandram & The English Club",
        highlight: "Best Contributor Award • LEEF'25 & World Book Day 2025",
        detail: "Recognized with the Best Contributor award for organising flagship literary and cultural events including LEEF'25 and World Book Day 2025."
      }
    ]
  }
};
