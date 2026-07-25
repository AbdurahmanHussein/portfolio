/* ------------------------------------------------------------------ */
/*  Shared data used across page.tsx and detail routes                 */
/* ------------------------------------------------------------------ */

export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    desc: string;
    fullDescription: string;
    techStack: string[];
    image: string;
    link?: string;
}

export interface Achievement {
    slug: string;
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    externalUrl: string;
    certLabel: string;
}

export interface Interview {
    title: string;
    outlet: string;
    desc: string;
    youtubeId: string;
    startTime: number;
}

export interface Social {
    label: string;
    href: string;
    iconPath: string;
}

/* ─── Projects ─────────────────────────────────────────────────────── */

export const PROJECTS: Project[] = [
    {
        slug: 'meri',
        title: 'Meri',
        subtitle: 'AI-Powered Government Service Assistant',
        desc: 'An intelligent platform providing clear explanations, required documents, and step-by-step guides for government services in multiple Ethiopian languages.',
        fullDescription:
            'Meri is an AI-powered government service procedure assistant that helps citizens navigate complex bureaucratic processes with ease. It provides clear explanations, lists of required documents, and step-by-step procedural guides — all in the user\'s own language. Supporting multiple Ethiopian languages including Amharic, Oromo, and Tigrinya, Meri uses predefined procedural data enriched by powerful AI API models to deliver accurate, context-aware guidance. The platform bridges the information gap between government services and citizens.',
        techStack: ['Next.js', 'AI/LLM APIs', 'Multilingual NLP', 'TypeScript', 'Vercel'],
        image: '/project-meri.png',
        link: 'https://meri-taupe.vercel.app/en',
    },
    {
        slug: 'cemx',
        title: 'CemX',
        subtitle: 'A Cement Exchanging Desktop Application',
        desc: 'A platform built with a focus on seamless UI/UX using Figma, helping connect cement suppliers and buyers.',
        fullDescription:
            'CemX is a comprehensive desktop application designed to digitize and streamline the cement trading industry in Ethiopia. The platform connects suppliers directly with buyers, enabling real-time pricing, inventory management, and secure order processing. The UI/UX was carefully crafted in Figma to ensure an intuitive experience for users who may not be tech-savvy, with a focus on clarity, accessibility, and speed.',
        techStack: ['Figma', 'UI/UX Design', 'Desktop Application', 'Prototyping'],
        image: '/project-cemx.png',
        link: '',
    },
    {
        slug: 'careerpathx',
        title: 'CareerPathX',
        subtitle: 'Career Guidance Responsive Website',
        desc: 'Responsive career guidance site built with HTML5, CSS, and JS, providing curated resources for students.',
        fullDescription:
            'CareerPathX is a responsive web platform built to help Ethiopian high school and university students navigate their career options. It provides curated resources including career assessments, industry overviews, and step-by-step guidance for popular career paths. The site was developed from scratch with vanilla HTML5, CSS, and JavaScript to ensure blazing-fast performance and accessibility even on low-bandwidth connections.',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        image: '/project-careerpathx.png',
        link: '',
    },
    {
        slug: 'eduhacks',
        title: 'EDUHACKS',
        subtitle: 'Educational Content Platform',
        desc: 'A distribution platform for Ethiopian high school students via Telegram, making quality education accessible.',
        fullDescription:
            'EDUHACKS is an educational content distribution platform specifically designed for Ethiopian high school students. Leveraging Telegram as the primary delivery channel, it overcomes infrastructure barriers by meeting students where they already are. The platform distributes curated study materials, practice exams, and educational content, helping bridge the digital divide in Ethiopian education.',
        techStack: ['Telegram Bot API', 'Python', 'Content Management', 'Education Tech'],
        image: '/project-eduhacks.png',
        link: '',
    },
    {
        slug: 'smart-study-books',
        title: 'Smart Study Books',
        subtitle: 'AI-Powered Interactive Digital Learning Platform',
        desc: 'An active AI-driven digital textbook and study platform providing interactive lessons, chapter summaries, and intelligent Q&A for students.',
        fullDescription:
            'Smart Study Books is an active digital learning platform transforming traditional textbooks into interactive AI-assisted study tools. High school and university students use Smart Study Books to access curriculum-aligned digital textbooks, generate instant chapter summaries, practice interactive quiz questions, and receive personalized explanations from an embedded AI tutor.',
        techStack: ['Next.js', 'AI/LLM APIs', 'Python', 'TypeScript', 'NLP', 'Tailwind CSS'],
        image: '/project-smartstudybooks.png',
        link: 'https://github.com/Abdu-Pro/Smart-Study-Books.git',
    },
    {
        slug: 'qalbii',
        title: 'Qalbii Focus',
        subtitle: 'Distraction-Free Focus & Ambient Audio Platform',
        desc: 'A web app providing serene ambient soundscapes, Lo-Fi music streams, and pomodoro timers to help students and developers focus without YouTube algorithmic distractions.',
        fullDescription:
            'Qalbii (derived from the Oromo and Arabic words for Heart & Mind) is a productivity web application designed to eliminate algorithmic distractions when listening to study music. By decoupling focus audio from YouTube recommendation loops, Qalbii provides a calm environment featuring customizable ambient soundscapes, Lo-Fi music, pomodoro productivity timers, and minimal visual aesthetics.',
        techStack: ['Next.js', 'React', 'TypeScript', 'Web Audio API', 'Tailwind CSS'],
        image: '/project-qalbii.png',
        link: 'https://github.com/Abdu-Pro/qalbii-destruction-free.git',
    },
    {
        slug: 'capp-tracker',
        title: 'Capp-Tracker',
        subtitle: 'College Application & Scholarship Deadline Tracker',
        desc: 'A responsive dashboard for tracking college application milestones, scholarship deadlines, required essay prompts, and document submissions.',
        fullDescription:
            'Capp-Tracker is a comprehensive digital dashboard built to simplify the application journey for international university and scholarship candidates. It helps students keep track of upcoming deadlines, organize required recommendation letters and transcripts, log essay prompts, and monitor scholarship applications with visual progress indicators and status badges.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'LocalStorage API', 'Responsive UI'],
        image: '/project-capptracker.png',
        link: 'https://github.com/Abdu-Pro/Capp-Tracker.git',
    },
];

/* ─── Achievements ─────────────────────────────────────────────────── */

export const ACHIEVEMENTS: Achievement[] = [
    {
        slug: 'nasa-space-apps',
        icon: '🚀',
        title: 'NASA Space Apps',
        subtitle: 'Galactic Problem Solver',
        description:
            'Recognized as a Galactic Problem Solver at the NASA International Space Apps Challenge — the world\'s largest annual hackathon. Worked on innovative solutions addressing real NASA challenges alongside a global community of scientists, technologists, and designers.',
        externalUrl: 'https://www.spaceappschallenge.org/',
        certLabel: 'Visit NASA Space Apps →',
    },
    {
        slug: 'yyas',
        icon: '🎓',
        title: 'Yale Young African Scholars',
        subtitle: 'YYAS 2024 Alumni',
        description:
            'Selected as an alumnus of the prestigious Yale Young African Scholars (YYAS) 2024 College Prep Summer Program. The program, run by Yale University, prepares outstanding African students for higher education by providing mentorship, college application guidance, and exposure to a global network of scholars.',
        externalUrl: 'https://africanscholars.yale.edu/',
        certLabel: 'Visit YYAS Program →',
    },
    {
        slug: 'space-way-2024',
        icon: '🛰️',
        title: 'Space Way 2024',
        subtitle: 'CubeSat Project Winner',
        description:
            'Won the Space Way 2024 CubeSat Project Launch competition, contributing to the development of a miniature satellite project. This experience provided hands-on exposure to aerospace engineering, satellite communication, and collaborative problem-solving at the intersection of technology and space exploration.',
        externalUrl: '#',
        certLabel: 'Learn More →',
    },
    {
        slug: 'student-body-president',
        icon: '🏫',
        title: 'Student Body President',
        subtitle: 'ODA SBS 2022',
        description:
            'Elected as Student Body Council President at ODA Secondary and Preparatory School in 2022. Led student government initiatives focused on improving school culture, organizing community service projects, and representing student interests to the school administration.',
        externalUrl: '#',
        certLabel: 'Learn More →',
    },
];

/* ─── Interviews ───────────────────────────────────────────────────── */

export const INTERVIEWS: Interview[] = [
    {
        title: 'Bishoftu City Media',
        outlet: 'TV Interview',
        desc: "Discussing ODA students' inspiration for innovation and community-driven projects.",
        youtubeId: 'uLWDxIS8eeg',
        startTime: 247,
    },
    {
        title: 'Addis Media Network (AMN) TV',
        outlet: 'TV Interview',
        desc: 'Interview on community support for students and youth innovation in Ethiopia.',
        youtubeId: 'B4rY50_8r_A',
        startTime: 242,
    },
];

/* ─── Socials ──────────────────────────────────────────────────────── */

export const SOCIALS: Social[] = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/abdurahman-beriso-558742418',
        iconPath:
            'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
    },
    {
        label: 'Telegram',
        href: 'https://t.me/mercynuf',
        iconPath:
            'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z',
    },
    {
        label: 'GitHub',
        href: 'https://github.com/Abdu-Pro',
        iconPath:
            'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
    },
];

export interface SkillCategory {
    title: string;
    icon: string;
    description: string;
    skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        title: 'AI & Machine Learning',
        icon: '🤖',
        description: 'Building intelligent applications with modern LLM architectures and natural language pipelines.',
        skills: ['AI/LLM APIs', 'Multilingual NLP', 'Prompt Engineering', 'RAG Systems', 'Contextual Assistants'],
    },
    {
        title: 'Full-Stack Development',
        icon: '⚡',
        description: 'Engineering responsive, scalable, and accessible web solutions with modern tools.',
        skills: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST & GraphQL APIs'],
    },
    {
        title: 'Data & Environmental Research',
        icon: '🌍',
        description: 'Analyzing real-world environmental data and building monitoring tools for social impact.',
        skills: ['Air Quality Analytics', 'Python Data Stack', 'SQL & Databases', 'Data Visualization', 'Research Methodology'],
    },
    {
        title: 'UI/UX & Product Design',
        icon: '🎨',
        description: 'Crafting intuitive user journeys and high-fidelity interface prototypes.',
        skills: ['Figma Prototyping', 'User Research', 'Design Systems', 'Responsive Layouts', 'Accessibility (a11y)'],
    },
];

/* ─── Nav Links ────────────────────────────────────────────────────── */

export const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];
