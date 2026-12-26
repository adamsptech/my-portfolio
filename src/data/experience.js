import trainerLeadImg from '../assets/trainer-lead.webp';

export const LEADERSHIP_HIGHLIGHT = {
    badge: "Leadership Highlight",
    role: "Lead Operational Trainer",
    company: "Giesecke+Devrient · On-site Assignment",
    period: "Nov – Dec 2026",
    location: "Gresik, East Java",
    image: trainerLeadImg,
    imageAlt: "Adam Syahputra with operational training participants in Gresik, East Java",
    summary:
        "Appointed Lead Trainer overseeing end-to-end operational knowledge transfer prior to system handover. Coordinated directly with project PICs to align theoretical modules and live hands-on workflows, concluding with structured post-test competency assessments.",
    metrics: [
        { value: "120", label: "Personnel Trained" },
        { value: "1 + 4", label: "Plenary + On-Site Batches" },
        { value: "30 / batch", label: "Hands-On Group Size" },
    ],
};

export const EXPERIENCE = [
    {
        role: "Lead Operational Training (On-site)",
        company: "Giesecke+Devrient",
        period: "Nov 2026 – Dec 2026",
        location: "Gresik, East Java",
        description:
            "Led end-to-end operational training for 120 personnel across 1 online plenary session and 4 intensive on-site hands-on batches (30 per batch). Conducted structured post-test competency verification prior to system handover.",
        isCurrent: false,
    },
    {
        role: "IT Software Support",
        company: "PT Giesecke & Devrient Indonesia",
        period: "Nov 2025 – Present",
        location: "Karawang, West Java",
        description:
            "Supporting enterprise IT infrastructure during integration, testing, and pre-handover readiness for automated storage and cash management operations. Manage Hyper-V VMs, Windows/Linux servers, MS SQL Server failover, local domain administration, and PKI workflows; collaborated with G+D's IT team in Germany on Hitachi enterprise storage configuration. Built internal automation utilities (Python, PHP/CodeIgniter, Next.js) and validated event-driven JSON message flows against interface specifications.",
        isCurrent: true,
    },
    {
        role: "Machine Learning Teaching Assistant",
        company: "Universitas Sanata Dharma",
        period: "Feb 2025 – Jul 2025",
        location: "Yogyakarta",
        description:
            "Facilitated weekly undergraduate Machine Learning lab and tutorial sessions, mentoring students on Python algorithm implementation, troubleshooting, code review, and project evaluation alongside the course lecturer.",
        isCurrent: false,
    },
    {
        role: "Mobile Development Cohort",
        company: "Bangkit Academy (Google, GoTo, Traveloka)",
        period: "Feb 2024 – Jun 2024",
        location: "900+ Hours · Remote",
        description:
            "Completed an intensive industry-standard Android engineering program covering Kotlin, Jetpack Compose, Coroutines, Retrofit, Room, MVVM, and Clean Architecture. Collaborated across Mobile, Cloud, and ML tracks to ship the SajiinDong capstone app.",
        isCurrent: false,
    },
    {
        role: "Technical Operator (InCASST & 30th DIES)",
        company: "Universitas Sanata Dharma",
        period: "Feb 2023 – Nov 2023",
        location: "Yogyakarta",
        description:
            "Operated main livestreaming systems and delivered real-time audio-visual technical support for international academic conferences and faculty anniversary events.",
        isCurrent: false,
    },
];

export const EDUCATION = {
    degree: "Bachelor of Informatics",
    institution: "Universitas Sanata Dharma",
    period: "2021 – 2025",
    location: "Yogyakarta, Indonesia",
};
