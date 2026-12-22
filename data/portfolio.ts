export interface PersonalInfo {
  name: string;
  shortName: string;
  rank: string;
  title: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  avatarImage: string;
  education: {
    university: string;
    degree: string;
    gpa: string;
    period: string;
    location: string;
    coursework: string[];
  };
  stats: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface SkillItem {
  name: string;
  level: string;
  tag: string;
}

export interface SkillCategory {
  category: "Frameworks & APIs" | "Databases" | "Tools & CV";
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export type ProjectTag = "backend" | "ai" | "fullstack";

export interface GalleryItem {
  src: string;
  caption: string;
  /** "screen" = app screenshot (default), "figure" = diagram / research chart */
  kind?: "screen" | "figure";
}

export interface ProjectItem {
  id: string;
  tags: ProjectTag[];
  title: string;
  subtitle: string;
  role: string;
  period: string;
  category: string;
  featureHighlight: string;
  shortDescription: string;
  description: string;
  architectureHighlights: string[];
  techStack: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  accentColor: string;
  gallery?: GalleryItem[];
}

export interface SideProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  period: string;
  icon: "map" | "ar" | "data";
  accent: "cyan" | "violet" | "emerald";
  focus: string[];
  tools: string[];
  highlights: string[];
  /** Optional detail page (/projects/[id]) with a cover figure and documentation gallery. */
  detail?: {
    description: string;
    /** Cover figure shown at the top of the detail page (e.g. the pipeline architecture). */
    image: string;
    accentColor: string;
    githubUrl?: string;
    gallery: GalleryItem[];
  };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  year: string;
  title: string;
  organizer: string;
  badge: string;
}

export const portfolioData: {
  personal: PersonalInfo;
  skills: SkillCategory[];
  projects: ProjectItem[];
  sideProjects: SideProjectItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
} = {
  personal: {
    name: "Raden Mas Galih Pradityo",
    shortName: "GALIH PRADITYO",
    rank: "S-RANK // BACKEND ARCHITECT",
    title: "Software Engineering Student | Backend & API Architecture Specialist",
    role: "Fifth-semester Software Engineering student at IPB University, focused on backend development, API design and database modeling.",
    headline:
      "Engineering resilient RESTful APIs, high-integrity SQL/NoSQL database schemas, and AI/Computer Vision backend pipelines.",
    summary:
      "Fifth-semester Software Engineering student at IPB University (GPA 3.80/4.00) focused on backend development, API design and database modeling. Builds REST APIs with Laravel and FastAPI on PostgreSQL, PostGIS, MySQL and MongoDB, including multi-role access control (RBAC, Sanctum, Row-Level Security), geospatial queries, and AI integrations with OpenCV and the Google Gemini API. Also comfortable on the frontend with React and Inertia.js. Seeking a backend developer internship.",
    location: "South Jakarta, Indonesia",
    email: "galihpradityo19@gmail.com",
    phone: "+62 895-0514-2755",
    linkedin: "https://linkedin.com/in/galihpradityo",
    github: "https://github.com/galihpradityo",
    resumeUrl: "/CV_Raden Mas Galih Pradityo.pdf",
    avatarImage: "/images/hero-architect.svg",
    education: {
      university: "IPB University",
      degree: "Bachelor of Applied Engineering in Software Engineering",
      gpa: "3.80 / 4.00",
      period: "Aug 2024 – Present",
      location: "Bogor, Indonesia",
      coursework: [
        "Backend Development",
        "Database Systems",
        "Object-Oriented Programming",
        "Web Development",
        "Data Structures",
        "System Analysis and Design",
      ],
    },
    stats: [
      {
        label: "Current GPA",
        value: "3.80",
        detail: "Scale 4.00 @ IPB University",
      },
      {
        label: "Projects Built",
        value: "5+",
        detail: "Backend, AI & Full-Stack Apps",
      },
      {
        label: "Core Stack",
        value: "Laravel & FastAPI",
        detail: "REST APIs & Database Design",
      },
      {
        label: "Availability",
        value: "Open for Intern",
        detail: "Backend / Software Engineer",
      },
    ],
  },

  skills: [
    {
      category: "Frameworks & APIs",
      subtitle: "Server frameworks, token authentication & clean REST architecture",
      accent: "violet",
      skills: [
        {
          name: "Laravel",
          level: "Advanced",
          tag: "MVC, Sanctum Auth, RBAC, Eloquent ORM",
        },
        {
          name: "FastAPI",
          level: "Advanced",
          tag: "Async Python REST APIs, ML Model Serving",
        },
        {
          name: "React",
          level: "Intermediate",
          tag: "TypeScript SPAs with Inertia.js & Laravel",
        },
      ],
    },
    {
      category: "Databases",
      subtitle: "Relational schema design, Row-Level Security & NoSQL modeling",
      accent: "cyan",
      skills: [
        {
          name: "PostgreSQL",
          level: "Advanced",
          tag: "Supabase RLS, PostGIS Spatial Queries, PL/pgSQL",
        },
        {
          name: "MySQL",
          level: "Advanced",
          tag: "Schema Migrations, Relational Normalization",
        },
        {
          name: "MongoDB",
          level: "Advanced",
          tag: "NoSQL Document Modeling, Regex & Aggregations",
        },
        {
          name: "Firebase",
          level: "Intermediate",
          tag: "FCM Push Notifications & Auth",
        },
      ],
    },
    {
      category: "Tools & CV",
      subtitle: "LLM integration, computer vision pipelines & cloud deployment",
      accent: "amber",
      skills: [
        {
          name: "Google Gemini API",
          level: "Advanced",
          tag: "REST Requests, Function Calling & Prompting",
        },
        {
          name: "OpenCV",
          level: "Intermediate",
          tag: "ExG/VARI Vegetation Indices & HSV Lesion Masks",
        },
        {
          name: "TensorFlow Lite",
          level: "Intermediate",
          tag: "MobileNetV2 Model Serving",
        },
        {
          name: "Docker",
          level: "Intermediate",
          tag: "Containerized API Services",
        },
        {
          name: "Railway",
          level: "Advanced",
          tag: "Cloud PaaS API Hosting",
        },
        {
          name: "Postman",
          level: "Advanced",
          tag: "API Testing & Collections",
        },
      ],
    },
  ],

  projects: [
    {
      id: "medigo",
      tags: ["backend", "ai", "fullstack"],
      title: "MediGo",
      subtitle: "AI-Integrated Healthcare Backend Application",
      role: "Fullstack Developer",
      period: "Nov 2026",
      category: "Competition Project",
      featureHighlight: "Full-Stack Platform, Sanctum RBAC, MediBot Gemini AI & Google Maps",
      shortDescription:
        "Healthcare facility platform on Laravel and MySQL, with Sanctum-based RBAC and MediBot, a Gemini-powered assistant that recommends nearby facilities.",
      description:
        "A full-stack healthcare platform for finding and reviewing health facilities (faskes). Built on Laravel MVC with normalized MySQL schemas, Sanctum token authentication with role-based access, and MediBot — an AI assistant that uses Google Gemini function calling to recommend facilities with geospatial filtering and Google Maps navigation.",
      architectureHighlights: [
        "Engineered an end-to-end full-stack web platform utilizing Laravel MVC, Blade templating, and responsive UI components, while designing normalized MySQL database schemas and migrations for efficient healthcare facility data management.",
        "Implemented secure client-server communication and token authentication using Laravel Sanctum to enforce strict role-based access control across user review workflows, community discussion forums, and admin moderation panels.",
        "Integrated an interactive AI healthcare assistant (MediBot) by connecting Google Gemini API via REST requests and native function calling, enabling dynamic real-time faskes recommendations with geospatial filtering and Google Maps navigation.",
      ],
      techStack: [
        "Laravel",
        "Blade",
        "Bootstrap 5",
        "JavaScript (ES6/AJAX)",
        "MySQL",
        "Laravel Sanctum",
        "Google Gemini API",
        "Postman",
      ],
      image: "/images/projects/medigo.svg",
      githubUrl: "https://github.com/misaelfpd/medigo",
      accentColor: "from-violet-600/30 via-indigo-600/20 to-cyan-500/20",
      gallery: [
        {
          src: "/images/projects/medigo/01-landing.jpg",
          caption:
            "Landing page of MediGo, a platform for finding nearby healthcare facilities.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/02-cari-faskes.jpg",
          caption:
            "Facility search with rating-sorted recommendations, type and BPJS filters, and distance from the user.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/03-detail-faskes.jpg",
          caption:
            "Facility detail with rating summary, reviews, contact information and an embedded map.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/04-peta-faskes.jpg",
          caption:
            "Interactive map of facilities within a GPS radius, synced with the side list.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/05-medibot-ai.jpg",
          caption:
            "MediBot AI assistant that suggests the right clinic or department from the symptoms a user describes.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/06-forum-diskusi.jpg",
          caption:
            "Health discussion forum with categories, facility tags, replies and upvotes.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/07-login.jpg",
          caption:
            "User sign-in; the web front end obtains its session token from the backend API.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/08-admin-dashboard.jpg",
          caption:
            "Admin dashboard with user, facility and forum statistics, user growth and an activity log.",
          kind: "screen",
        },
        {
          src: "/images/projects/medigo/09-admin-faskes.jpg",
          caption:
            "Admin directory of 3,000+ healthcare facilities with class and BPJS filters, ratings and edit actions.",
          kind: "screen",
        },
      ],
    },
    {
      id: "nalarruang",
      tags: ["backend", "fullstack"],
      title: "NalarRuang",
      subtitle: "Lifestyle-Based WebGIS for Residential Area Recommendation",
      role: "Backend Developer & System Analyst",
      period: "Sep 2026 – Dec 2026",
      category: "Academic Project",
      featureHighlight: "PostGIS Spatial API, TestFit-Style Land Capacity Engine, SRS & Persona Scoring",
      shortDescription:
        "WebGIS for Jabodetabek on Laravel and PostGIS. I wrote the SRS, then built Uji Lahan, an API that turns a land plot drawn on the map into a site plan.",
      description:
        "A WebGIS that recommends residential areas across Jabodetabek based on lifestyle personas, built on Laravel 13, Inertia + React 19 and PostgreSQL/PostGIS with real data from official sources. I started as the System Analyst — writing the SRS, persona scoring rules and API contracts — then moved into backend development, where I built Uji Lahan: a TestFit-inspired feature that turns a land plot drawn on the map into an estimated site plan with zoning checks, building capacity and a 3D preview.",
      architectureHighlights: [
        "Authored the SRS (BPMN, use cases, testable NFRs) and designed the 0–3 star persona scoring with 1.2 / 2.5 / 5 km proximity thresholds, then co-defined the API contracts for map layers, search, scoring and the Commute Simulator.",
        "Built the Uji Lahan endpoint (POST /api/lahan) on Laravel and PostGIS: it validates drawn polygons, reads RDTR DKI 2022 zoning to check KDB/KLB/KDH limits, and automatically excludes InaRISK flood-prone areas from the buildable area.",
        "Engineered a land-capacity service that generates lot grids, boarding-house and apartment unit layouts, parking (angle, padding, max run), lift and stair cores, and priority-based zone masking for four building types.",
        "Covered the land-capacity API and services with 70+ PHPUnit cases plus JS unit tests, and built the React side: zone editor, undo/redo, scheme comparison, CSV/PDF reports and a three.js 3D preview on MapLibre.",
      ],
      techStack: [
        "Laravel 13",
        "PHP",
        "PostgreSQL",
        "PostGIS",
        "React 19",
        "TypeScript",
        "Inertia.js",
        "MapLibre GL JS",
        "three.js",
        "PHPUnit",
        "QGIS",
        "Figma",
      ],
      image: "/images/projects/nalarruang.svg",
      githubUrl: "https://github.com/farrelzaki/NalarRuang",
      accentColor: "from-cyan-600/30 via-sky-600/20 to-amber-500/20",
      gallery: [
        {
          src: "/images/projects/nalarruang/01-landing.jpg",
          caption:
            "Landing page of NalarRuang, a WebGIS for finding liveable residential areas in Jabodetabek.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/02-persona.jpg",
          caption:
            "Lifestyle personas (Commuter, Driver, Social & Vibe, Zen and more) that drive area scoring.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/03-fitur-utama.jpg",
          caption:
            "Core features: requirement search, smart point inspector and commute simulator.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/04-point-inspector.jpg",
          caption:
            "Point inspector: click any spot to get a 0-3 star score per persona, computed with PostGIS spatial queries.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/05-top3-rekomendasi.jpg",
          caption:
            "Free-text requirement search returning the Top 3 matching areas with a match percentage.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/06-detail-kawasan.jpg",
          caption:
            "Area detail with village boundary, persona fit and nearby KRL stations.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/07-layer-risiko-banjir.jpg",
          caption:
            "Spatial layers on a MapLibre map: InaRISK flood-risk zones, BNPB 2020 flood extent and KRL lines.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/08-uji-lahan.jpg",
          caption:
            "Site Test (Uji Lahan): draw a plot on the map and get an auto-generated apartment layout with perimeter blocks, central parking and green space.",
          kind: "screen",
        },
        {
          src: "/images/projects/nalarruang/09-uji-lahan-3d.jpg",
          caption:
            "Site Test capacity estimate (10,260 units across 20 floors, lift cores and density) with a 3D preview of the apartment massing.",
          kind: "screen",
        },
      ],
    },
    {
      id: "agrivision",
      tags: ["backend", "ai"],
      title: "Agrivision",
      subtitle: "Tomato Disease Detection & Health Monitoring System",
      role: "Backend Developer",
      period: "Sep 2026 – Present",
      category: "Academic Project",
      featureHighlight: "FastAPI on Railway, dual OpenCV pipeline, PostgreSQL RLS",
      shortDescription:
        "FastAPI service on Railway that classifies 10 tomato leaf diseases with TFLite and measures damage severity through an OpenCV pipeline.",
      description:
        "A tomato disease detection and health monitoring system. FastAPI endpoints on Railway serve a MobileNetV2 (TFLite) model for sub-second classification, a dual OpenCV pipeline estimates damage severity, and a Supabase PostgreSQL schema secured with Row-Level Security backs the Next.js and Flutter clients.",
      architectureHighlights: [
        "Engineered and deployed scalable RESTful APIs using FastAPI on Railway to serve TFLite models (MobileNetV2), delivering sub-second disease classification across 10 classes of tomato leaves.",
        "Developed a dual computer vision processing pipeline with OpenCV to compute vegetation indices (ExG & VARI) and isolate lesion masks (HSV), accurately calculating plant damage percentage and severity levels.",
        "Designed a secure PostgreSQL (Supabase) schema implementing strict Row-Level Security (RLS), automated PL/pgSQL aggregation triggers, and idempotent transaction flows connected to Next.js and Flutter clients.",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "PostgreSQL (Supabase)",
        "OpenCV",
        "TensorFlow Lite",
        "Docker",
        "Railway",
        "Postman",
      ],
      image: "/images/projects/agrivision.svg",
      githubUrl: "https://github.com/Argy1/AgriVision",
      accentColor: "from-emerald-600/30 via-teal-600/20 to-cyan-500/20",
      gallery: [
        {
          src: "/images/projects/agrivision/01-landing.jpg",
          caption:
            "Landing page: farmers see the three-step flow (photo → AI check → treatment advice) before signing up.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/02-unggah-foto.jpg",
          caption:
            "Upload a single tomato-leaf photo per zone. A gate model rejects non-tomato images before diagnosis runs.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/03-hasil-diagnosis.jpg",
          caption:
            "Diagnosis result served by the FastAPI service: disease class, confidence, severity, affected leaf area and VARI health score, plus rule-based treatment advice.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/04-dashboard.jpg",
          caption:
            "Dashboard summarising monitored zones, weekly diagnoses and the 30-day plant-health trend.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/05-monitoring.jpg",
          caption:
            "Per-zone health trend and ranking, aggregated by a PL/pgSQL trigger into daily zone-health records.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/06-analitik.jpg",
          caption:
            "Analytics: most frequent diseases and the weekly severity trend over the last eight weeks.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/07-riwayat.jpg",
          caption:
            "Diagnosis history with zone and severity filters, protected per user by Row-Level Security.",
          kind: "screen",
        },
        {
          src: "/images/projects/agrivision/10-arsitektur-sistem.png",
          caption:
            "System architecture: Next.js and Flutter clients, Supabase (Auth, Storage, PostgreSQL RLS) and the FastAPI inference pipeline on Railway.",
          kind: "figure",
        },
        {
          src: "/images/projects/agrivision/11-akurasi-model.png",
          caption:
            "MobileNetV2 accuracy, lab-only vs combined training (3 seeds): field accuracy on Tomato-Village rises from 42.5% to 91.4%.",
          kind: "figure",
        },
        {
          src: "/images/projects/agrivision/12-matriks-konfusi.png",
          caption:
            "Confusion matrices on Tomato-Village field photos for the lab-only and combined training scenarios.",
          kind: "figure",
        },
      ],
    },
    {
      id: "ba-yu",
      tags: ["fullstack", "backend"],
      title: "Ba-Yu",
      subtitle: "BelajarYuk! – Collaborative Study & Note-Sharing Platform",
      role: "Fullstack & System Analyst",
      period: "Feb 2026 – Jun 2026",
      category: "Academic Project",
      featureHighlight: "Responsive SPA, RESTful architecture, NoSQL data modeling",
      shortDescription:
        "Note-sharing platform for students: a React SPA and Android app on a Laravel 12 + MongoDB REST API, with FCM push notifications.",
      description:
        "A collaborative study and note-sharing platform. I led the system analysis (SRS/UML) and architecture, then built the Laravel 12 REST API with MongoDB schemas, a responsive React (TypeScript) SPA, and an Android build via Capacitor JS with Firebase Cloud Messaging.",
      architectureHighlights: [
        "Designed the overall system architecture, authored technical documentation (SRS/UML), and architected scalable RESTful APIs with MongoDB schemas.",
        "Developed an end-to-end responsive SPA and Android app using React (TypeScript), Tailwind CSS, and Laravel 12 for rich-text note authoring.",
        "Integrated cross-platform mobile features using Capacitor JS, incorporating Firebase Cloud Messaging (FCM) for automated real-time push notifications.",
      ],
      techStack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Laravel 12",
        "PHP",
        "MongoDB",
        "Capacitor JS",
        "Firebase (FCM/Auth)",
        "UML Diagram Tools",
      ],
      image: "/images/projects/bayu.svg",
      githubUrl: "https://github.com/Haitsam06/Ba-Yu",
      accentColor: "from-cyan-600/30 via-blue-600/20 to-indigo-500/20",
      gallery: [
        {
          src: "/images/projects/bayu/01-landing.jpg",
          caption:
            "Landing page of Ba-Yu (Belajar Yuk), a note-sharing platform for students and verified experts.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/02-jelajahi-catatan.jpg",
          caption:
            "Public explore feed with tabs, search and expert recommendations, served by the MongoDB-backed posts API.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/03-detail-catatan.jpg",
          caption:
            "Note detail with subject, grade level, expert-review badge, likes and comments.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/04-login.jpg",
          caption:
            "Sign-in with email or Google OAuth (Socialite on web, Firebase Authentication on Android).",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/05-verifikasi-email.jpg",
          caption:
            "Email verification gate: unverified accounts are held here before reaching the app.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/06-beranda.jpg",
          caption:
            "Signed-in home feed with featured notes, subject filters and trending notes.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/07-editor-catatan.jpg",
          caption:
            "Rich-text note editor with blocks for images, video, code, math formulas and quotes.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/08-statistik-belajar.jpg",
          caption:
            "Learning statistics with daily target, study streak, activity chart and learning calendar.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/09-admin-dashboard.jpg",
          caption:
            "Admin workspace for expert certification review, platform metrics and data export.",
          kind: "screen",
        },
        {
          src: "/images/projects/bayu/10-admin-pengguna.jpg",
          caption:
            "Admin user directory with note and follower counts, and expert role management.",
          kind: "screen",
        },
      ],
    },
    {
      id: "qlc",
      tags: ["backend"],
      title: "QLC",
      subtitle: "Qur'anic Leadership Centre – Academic & Student Management Platform",
      role: "Backend Developer",
      period: "Feb 2026 – Jun 2026",
      category: "Academic Project",
      featureHighlight: "4-role RBAC authentication, MongoDB query pipeline",
      shortDescription:
        "Laravel 12 + MongoDB REST API for an Islamic education centre, with role-based access for admins, teachers, parents and partners.",
      description:
        "A student and academic management platform for an Islamic education centre. The Laravel 12 + MongoDB REST API handles enrollment, programs, partner institutions and events, with RBAC across 4 user roles, custom middleware, paginated regex search and secure file uploads.",
      architectureHighlights: [
        "Architected and developed RESTful APIs using Laravel 12 and MongoDB to manage core academic operations, including student enrollment, program directories, partner institutions, and event scheduling.",
        "Implemented multi-role authentication and authorization (RBAC) supporting 4 distinct user roles (Admin, Teacher, Parents, and Mitra) using custom middleware and strict request validation.",
        "Engineered efficient MongoDB data queries with regex search, pagination, and secure multipart file handling for student registration documents, payment proofs, and institutional galleries.",
      ],
      techStack: [
        "PHP",
        "Laravel 12",
        "MongoDB",
        "Laravel Sanctum",
        "Inertia.js",
        "Postman",
      ],
      image: "/images/projects/qlc.svg",
      githubUrl: "https://github.com/Haitsam06/QLC",
      accentColor: "from-amber-500/30 via-orange-600/20 to-violet-600/20",
      gallery: [
        {
          src: "/images/projects/qlc/01-beranda.jpg",
          caption:
            "Public landing page of the Qur'anic Leadership Centre.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/02-pilar-karakter.jpg",
          caption:
            "Landing section presenting the five character pillars of the curriculum.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/03-kalender-agenda.jpg",
          caption:
            "Public event calendar, filled from the agenda API by visibility (public / partner).",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/04-login.jpg",
          caption:
            "Single sign-in portal that routes admins, teachers, parents and partners to their own dashboards.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/05-admin-siswa.jpg",
          caption:
            "Student management with search, status and program filters, linked to parent and program records.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/06-admin-guru.jpg",
          caption:
            "Teacher management backed by a paginated MongoDB regex search; each teacher gets a user account.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/07-admin-wali-murid.jpg",
          caption:
            "Parent (wali murid) management, creating the parent profile and login account together.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/08-admin-mitra.jpg",
          caption:
            "Partner institution management with MOU documents and active / inactive status.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/09-admin-agenda.jpg",
          caption:
            "Admin agenda calendar for creating events and choosing who can see them.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/10-admin-program.jpg",
          caption:
            "Program directory managed from the admin panel and shown on the landing page.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/11-wali-anak-saya.jpg",
          caption:
            "Parent view listing their enrolled children, programs and enrollment status.",
          kind: "screen",
        },
        {
          src: "/images/projects/qlc/12-wali-pendaftaran.jpg",
          caption:
            "Four-step enrollment wizard where parents pick a program and register a child.",
          kind: "screen",
        },
      ],
    },
    {
      id: "set-ais",
      tags: ["fullstack", "backend"],
      title: "SET Alumni Information System",
      subtitle: "Alumni Information System for Software Engineering Technology",
      role: "Fullstack Developer & System Analyst",
      period: "Nov 2025 – Dec 2025",
      category: "Academic Project",
      featureHighlight: "Laravel 12 & React 19 Inertia SPA, Driver.js Onboarding, RBAC & PII Security",
      shortDescription:
        "Alumni information system built as a Laravel 12 + React 19 Inertia SPA, with strict RBAC, PII protection and guided onboarding.",
      description:
        "An alumni information system for IPB University's Software Engineering Technology program. I authored the SRS/SKPL and built the full-stack architecture with Laravel 12 and React 19 (Inertia.js): composite-indexed relational schemas, strict RBAC with PII protection, rate-limited auth, email verification, Driver.js onboarding and exportable reports.",
      architectureHighlights: [
        "Authored comprehensive Software Requirements Specifications (SRS/SKPL) and engineered the core full-stack architecture utilizing Laravel 12, React 19, and Inertia.js.",
        "Designed responsive SPA interfaces with Tailwind CSS and interactive onboarding (Driver.js), structured with optimized relational database constraints and composite indexing.",
        "Enforced strict RBAC and PII privacy protection, implementing rate-limited authentication, automated email verification, and XSS sanitization.",
      ],
      techStack: [
        "Laravel 12",
        "React 19",
        "Inertia.js",
        "Tailwind CSS",
        "MySQL / PostgreSQL",
        "PHPUnit",
      ],
      image: "/images/projects/set-ais.svg",
      githubUrl: "https://github.com/galihpradityo/set-alumni-information-system",
      accentColor: "from-emerald-600/30 via-teal-600/20 to-cyan-500/20",
      gallery: [
        {
          src: "/images/projects/set-ais/01-beranda.jpg",
          caption:
            "Public landing page introducing the alumni network of the Software Engineering Technology program.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/02-direktori-alumni.jpg",
          caption:
            "Public alumni directory with category filters and search by name, role, company or skill.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/03-karir-mentoring.jpg",
          caption:
            "Career board where alumni post job openings and mentoring offers for students.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/04-warta-agenda.jpg",
          caption:
            "News and events feed managed by admins, with category labels and search.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/05-login.jpg",
          caption:
            "Alumni sign-in page; admins use a separate, rate-limited login.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/06-onboarding.jpg",
          caption:
            "Driver.js guided tour that walks new alumni through their dashboard on first login.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/07-dashboard-alumni.jpg",
          caption:
            "Alumni dashboard with profile-strength score and privacy controls for email and phone.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/08-edit-profil.jpg",
          caption:
            "Profile editor for photo, personal, academic and career information.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/09-admin-dashboard.jpg",
          caption:
            "Admin dashboard with alumni statistics, registration trend and recent activity.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/10-admin-kelola-alumni.jpg",
          caption:
            "Alumni management table with filters, account status, profile completeness and export.",
          kind: "screen",
        },
        {
          src: "/images/projects/set-ais/11-admin-activity-logs.jpg",
          caption:
            "Activity log that records logins and admin actions, exportable to CSV.",
          kind: "screen",
        },
      ],
    },
  ],

  sideProjects: [
    {
      id: "cart-abandonment",
      title: "E-Commerce Cart Abandonment Classification",
      subtitle: "Distributed Big Data Pipeline & Model Benchmarking",
      category: "Academic Project",
      role: "Data Engineer & ML Analyst",
      period: "Aug 2026 – Dec 2026",
      icon: "data",
      accent: "emerald",
      focus: ["Big Data Processing", "Pipeline Engineering", "Hyperparameter Tuning", "Statistical Evaluation", "Explainable AI"],
      tools: ["Python", "PySpark", "Spark MLlib", "Parquet", "scikit-learn", "pandas", "Jupyter"],
      highlights: [
        "Engineered a leakage-safe PySpark pipeline (split-before-fit) over 1M rows and 57 features; converting raw CSV to Snappy Parquet cut storage by 84% and made loading 15× faster.",
        "Benchmarked LR, Decision Tree, Random Forest and GBT in Spark MLlib with a 72-config grid search, 5-fold CV, McNemar tests and bootstrap CIs — the tuned Decision Tree hit 0.990 ROC-AUC, training ~22× faster than Random Forest.",
        "Explained decisions with a depth-3 surrogate tree (98.3% fidelity), permutation importance and exact Shapley values, segmented customers with K-Means, and drafted a manuscript for the JIKO journal.",
      ],
      detail: {
        description:
          "A Big Data course project on predicting e-commerce cart abandonment. I built a leakage-safe PySpark pipeline over 1 million rows, stored the data as Snappy Parquet, benchmarked six Spark MLlib models with statistical tests, and explained the champion Decision Tree with a surrogate tree, permutation importance and SHAP. The results were packaged into an interactive evaluation dashboard.",
        image: "/images/projects/cart-abandonment/00-pipeline-arsitektur.jpg",
        accentColor: "from-emerald-600/30 via-amber-500/20 to-cyan-500/20",
        gallery: [
          {
            src: "/images/projects/cart-abandonment/01-dashboard-data-pipeline.jpg",
            caption:
              "Evaluation dashboard, data tab: 1M rows, Parquet saving 83.75% of storage, the split-before-fit pipeline steps and the stress-vs-abandonment trend.",
            kind: "screen",
          },
          {
            src: "/images/projects/cart-abandonment/02-dashboard-evaluasi-model.jpg",
            caption:
              "Evaluation dashboard, model tab: six Spark MLlib models compared with ROC-AUC, bootstrap 95% CIs, 5-fold CV and training time; the tuned Decision Tree reaches 0.9904.",
            kind: "screen",
          },
          {
            src: "/images/projects/cart-abandonment/03-dashboard-interpretabilitas.jpg",
            caption:
              "Evaluation dashboard, interpretability tab: a four-leaf surrogate tree (98.28% fidelity), a rule simulator and grouped permutation importance.",
            kind: "screen",
          },
          {
            src: "/images/projects/cart-abandonment/04-confusion-matrix.jpg",
            caption:
              "Confusion matrix of the tuned Decision Tree on 200,277 test users: 93.99% accuracy, 0.9399 weighted F1, 0.9904 ROC-AUC.",
            kind: "figure",
          },
          {
            src: "/images/projects/cart-abandonment/05-kurva-roc-pr.jpg",
            caption: "ROC and precision-recall curves for all six models on the test set.",
            kind: "figure",
          },
          {
            src: "/images/projects/cart-abandonment/06-shap-summary.jpg",
            caption:
              "SHAP summary comparing the single tree with the Random Forest; impulse buying score and financial stress drive the predictions.",
            kind: "figure",
          },
          {
            src: "/images/projects/cart-abandonment/07-skalabilitas-pyspark.jpg",
            caption:
              "PySpark scalability benchmark: training time by data volume and CPU cores, and Apache Parquet versus CSV.",
            kind: "figure",
          },
        ],
      },
    },
    {
      id: "ar-app",
      title: "Interactive AR Application",
      subtitle: "Marker-Based Augmented Reality Experience",
      category: "Academic Project",
      role: "AR Developer",
      period: "Feb 2026 – Jun 2026",
      icon: "ar",
      accent: "violet",
      focus: ["Augmented Reality", "Marker-Based Tracking", "3D Modeling", "UI/UX Design"],
      tools: ["Unity", "Vuforia Engine", "Blender"],
      highlights: [
        "Built an interactive AR app in Unity that projects 3D models and environments into real-world spaces.",
        "Implemented marker-based tracking with Vuforia Engine for accurate image recognition and stable rendering of virtual objects.",
        "Modeled and optimized 3D assets in Blender before bringing them into Unity, keeping the mobile experience smooth.",
      ],
    },
  ],

  experience: [
    {
      id: "site-2025",
      organization: "SITE 2025",
      role: "Group Facilitator",
      period: "Sep 2025 – Dec 2025",
      type: "Organizational Leadership",
      description:
        "Facilitated, mentored, and monitored freshmen during their comprehensive orientation and team-building program leading up to the final event.",
      highlights: [
        "Mentored and guided a group of 12 freshmen through a comprehensive orientation and team-building program leading up to the peak event.",
        "Facilitated group discussions, monitored participant engagement, and acted as the primary liaison between the new students and the organizing committee.",
        "Evaluated participant progress and coordinated with event supervisors to ensure all orientation objectives were successfully met.",
      ],
    },
    {
      id: "srd-2025",
      organization: "Scholarship Reach a Dreams",
      role: "Logistics Staff",
      period: "May 2025 – Sep 2025",
      type: "Operations & Asset Management",
      description:
        "Spearheaded procurement, layout planning, venue preparation, inventory tracking, and distribution of essential scholarship materials.",
      highlights: [
        "Spearheaded the procurement, design, and allocation of essential event equipment and physical assets.",
        "Coordinated end-to-end operational logistics, including venue setup, inventory tracking, and technical troubleshooting to ensure seamless event execution.",
        "Managed the distribution flow of scholarship materials, ensuring all logistical requirements were fulfilled on schedule.",
      ],
    },
    {
      id: "bem-sv-ipb-2025",
      organization: "Pendidikan Karya BEM SV IPB",
      role: "Sponsorship Staff",
      period: "Feb 2025 – Jun 2025",
      type: "Corporate Partnerships & Funding",
      description:
        "Prospected 100+ partner companies, pitched sponsorship proposals, negotiated strategic funding agreements, and ensured brand visibility commitments were met.",
      highlights: [
        "Prospected and reached out to 100+ target companies, successfully pitching and submitting tailored sponsorship proposals to secure event funding.",
        "Negotiated financial and in-kind partnerships to support the execution of a large-scale inter-institutional competition.",
        "Managed ongoing communications with corporate partners, ensuring all promotional agreements and brand visibility metrics were fulfilled during the event.",
      ],
    },
  ],

  achievements: [
    {
      year: "2026 / 2027",
      title: "Awardee of YPLI Scholarship",
      organizer: "YPLI",
      badge: "Scholarship Awardee",
    },
    {
      year: "2025",
      title: "2nd Place, International Short Movie Competition",
      organizer: "Portal 7",
      badge: "International 2nd Place",
    },
    {
      year: "2025",
      title: "2nd Place, National Short Movie Competition",
      organizer: "SEMNASA ITCAS",
      badge: "National 2nd Place",
    },
    {
      year: "2025",
      title: "Semifinalist, Business Plan Competition",
      organizer: "Ideanation Competition",
      badge: "National Semifinalist",
    },
  ],
};

/** Turns a side project that has a `detail` block into the shape the project detail page renders. */
export function sideProjectAsProject(side: SideProjectItem): ProjectItem | null {
  if (!side.detail) return null;
  return {
    id: side.id,
    tags: [],
    title: side.title,
    subtitle: side.subtitle,
    role: side.role,
    period: side.period,
    category: side.category,
    featureHighlight: side.focus.join(", "),
    shortDescription: side.highlights[0] ?? side.detail.description,
    description: side.detail.description,
    architectureHighlights: side.highlights,
    techStack: side.tools,
    image: side.detail.image,
    githubUrl: side.detail.githubUrl,
    accentColor: side.detail.accentColor,
    gallery: side.detail.gallery,
  };
}

/** Looks up a main project, or a side project that has its own detail page. */
export function findProjectById(id: string): ProjectItem | undefined {
  const main = portfolioData.projects.find((p) => p.id === id);
  if (main) return main;
  const side = portfolioData.sideProjects.find((p) => p.id === id);
  return side ? sideProjectAsProject(side) ?? undefined : undefined;
}
