import coverModularReport from '../assets/cover-modular-report.svg';
import coverSupplyChain from '../assets/cover-supply-chain.svg';
import coverDms from '../assets/cover-dms.svg';
import coverBizflow from '../assets/cover-bizflow.svg';
import coverPortRequest from '../assets/cover-port-request.svg';
import sajiindongCover from '../assets/sajiindong_cover_1771303113991.png';
import satsetWaCover from '../assets/satset_wa_cover_1771302805014.png';
import logscopeCover from '../assets/logscope_cover_1771303051178.png';
import simpanbaseCover from '../assets/simpanbase_cover_1771303163144.png';

export const PROJECT_CATEGORIES = [
    "All",
    "Enterprise & Web",
    "Systems & Automation",
    "Mobile",
];

export const PROJECTS = [
    {
        title: "Modular Report Studio",
        description:
            "Offline-ready modular visual report builder and operational portal built for pre-handover reporting workflows. Features a Puck drag-and-drop editor, SQLite RBAC, audit logging, SHA-256 verified server-side PDF rendering, and ExcelJS export.",
        technologies: ["Next.js 16", "React 19", "TypeScript", "Puck", "SQLite", "Docker"],
        year: "2026",
        image: coverModularReport,
        category: "Enterprise & Web",
        featured: true,
        isPrivate: true,
        link: "",
    },
    {
        title: "Supply Chain Interface Tracker",
        description:
            "Self-initiated real-time interface message monitoring and automated warehouse inventory reconciliation dashboard that accelerated multi-vendor integration and testing on-site with multi-level correlation keys and lazy JSON payload inspection.",
        technologies: ["Next.js 15", "TypeScript", "MS SQL Server", "ExcelJS"],
        year: "2026",
        image: coverSupplyChain,
        category: "Enterprise & Web",
        featured: true,
        isPrivate: true,
        link: "",
    },
    {
        title: "Portable Document Management System",
        description:
            "Independent single-binary Rust document-control platform (ArsipKu DMS) for office archive workflows featuring embedded frontend assets, TLS encryption, Argon2 authentication, SHA-256 integrity checks, PDF/Excel parsing, and dedicated license keygen tooling.",
        technologies: ["Rust", "Axum", "SQLite", "TLS", "Argon2"],
        year: "2026",
        image: coverDms,
        category: "Systems & Automation",
        featured: true,
        isPrivate: true,
        link: "",
    },
    {
        title: "BizFlow",
        description:
            "Mobile-first business process reference application for operational rules, ordered inter-system message flows, and interactive sequence diagrams.",
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
        year: "2026",
        image: coverBizflow,
        category: "Enterprise & Web",
        featured: false,
        isPrivate: true,
        link: "",
    },
    {
        title: "Firewall Port Request Automation",
        description:
            "Python automation utility that generates standardized firewall port-open request Excel workbooks from dynamic JSON/CSV connection inputs and IP reference tables for network team submissions.",
        technologies: ["Python", "JSON / CSV", "Excel Automation", "Network Ops"],
        year: "2026",
        image: coverPortRequest,
        category: "Systems & Automation",
        featured: false,
        isPrivate: true,
        link: "",
    },
    {
        title: "Satset WA",
        description:
            "Flutter productivity app for WhatsApp enabling direct messaging without saving contacts, camera/gallery OCR scanning, templates, Mini-CRM, bulk mode, and scheduled reminders.",
        technologies: ["Flutter", "Dart", "OCR", "SQLite"],
        year: "2026",
        image: satsetWaCover,
        category: "Mobile",
        featured: false,
        isPrivate: false,
        link: "https://github.com/adamsptech/Satset-WA-Showcase",
    },
    {
        title: "LogScope",
        description:
            "Drag-and-drop log file analyzer delivering instant interactive charts and visual diagnostics built with Next.js and TypeScript.",
        technologies: ["Next.js", "TypeScript", "Chart.js"],
        year: "2026",
        image: logscopeCover,
        category: "Enterprise & Web",
        featured: false,
        isPrivate: false,
        link: "https://github.com/adamsptech/logscope",
    },
    {
        title: "SimpanBase (CMMS)",
        description:
            "Computerized Maintenance Management System featuring recurring Preventive Maintenance checklists, Corrective Maintenance tracking, RBAC, and multi-level approval workflows. Internal build, not yet deployed in live production.",
        technologies: ["Laravel 11", "PHP 8.2", "Filament v3", "MySQL"],
        year: "2026",
        image: simpanbaseCover,
        category: "Enterprise & Web",
        featured: false,
        isPrivate: false,
        link: "https://github.com/adamsptech/laravel-simpanbase",
    },
    {
        title: "SajiinDong App",
        description:
            "Bangkit Academy 2024 Capstone Project: AI-powered culinary recommendation Android app for diet and bulking goals built with Clean Architecture and MVVM.",
        technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit"],
        year: "2024",
        image: sajiindongCover,
        category: "Mobile",
        featured: false,
        isPrivate: false,
        link: "https://github.com/adamsptech/SajiinDong-App",
    },
];
