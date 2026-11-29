export const navItems = [
    // { name: "About", link: "#about" },
    { name: "Projects", link: "projects" },
    { name: "Experience", link: "experience" },
    { name: "Contact", link: "mailto:otman.elkantaoui@gmail.com" },
];

export const stack = [
    "react",
    "next.js",
    "tailwindcss",
    "typescript",
    "HTML5",
    "CSS3",
    "redux",
    "framer-motion",
    "shadcn ui",
    "chakra ui",
    "ant design",
    "jQuery",
    "bootstrap",
    "git",
    "nodeJs",
    "react query",
    "expressJs",
    "prisma",
];

export type Project = {
    id: number;
    title: string;
    des: string;
    img?: string;
    iconLists: string[];
    link?: string;
    status?: string;
    stackLabel?: string;
    linkLabel?: string;
};

export const projects: Project[] = [
    {
        id: 5,
        title: "SpreadSheetGym",
        des: "Browser-local spreadsheet practice and file tools. Built answer evaluation, cleanup and comparison workflows, with prerendered React routes for discoverability.",
        iconLists: ["react"],
        stackLabel: "React · Vite · Custom formula engine",
        status: "Browser-local tools",
        link: "https://spreadsheetgym.com",
        linkLabel: "Visit website",
    },
    {
        id: 6,
        title: "Cursed Alarm v2",
        des: "QR-dismissed Android alarms with a custom Kotlin engine behind an Expo interface. Implemented reboot restoration, ringing recovery and onboarding. Closed-test release; device limitations apply.",
        iconLists: ["react", "typescript"],
        stackLabel: "React Native · Expo · Kotlin · Zustand",
        status: "Closed testing",
        link: "https://cursedalarm.polymad.dev",
        linkLabel: "Project website",
    },
    {
        id: 7,
        title: "PolyClips V2",
        des: "A local-first browser editor and recorder with saved projects, undo/redo, multitrack editing and annotations. Prototype with browser-local storage and export/tracking limitations; no transitions yet.",
        iconLists: ["react", "typescript", "ffmpeg"],
        stackLabel: "React · PIXI.js · FFmpeg.wasm · IndexedDB",
        status: "Local-first prototype",
    },
    {
        id: 8,
        title: "Qahwa contributions",
        des: "Extended a shared virtual coworking café with games, shared todos, disconnect handling, moderated billboard booking and persistent typing leaderboards. My feature contributions, not sole authorship of the platform.",
        iconLists: ["react", "typescript"],
        stackLabel: "React · Three.js · Fastify · PostgreSQL",
        status: "Team contribution",
    },
    {
        id: 9,
        title: "Content Factory contributions",
        des: "Added an explainer-video format and agent work queue, plus Gemini/OpenRouter storyboard and speech adapters. Scoped contributions across typed APIs, configuration UI and Remotion rendering in a collaborative platform.",
        iconLists: ["react", "typescript"],
        stackLabel: "React · Hono · Effect · Remotion · MCP",
        status: "Team contribution",
    },
    {
        id: 10,
        title: "Upvote Chat",
        des: "A Twitch-extension prototype for viewer-upvoted messages. Built per-channel vote boards, identity checks, moderation and live updates. Integration tested against simulated Twitch; real-channel validation and approval remain unverified.",
        iconLists: [],
        stackLabel: "JavaScript · Cloudflare Workers · Durable Objects",
        status: "Twitch prototype",
    },
    {
        id: 1,
        title: "Junior-Prep - Ace Your Interviews",
        des: "junior-prep is a website for junior web developers to practice interview questions, record your progress and find teams to collaborate with.",
        img: "/junior-prep.webp",
        iconLists: ["typescript", "next.js", "shadcn ui", "react query", "prisma"],
        link: "https://junior-prep.com",
    },
    {
        id: 2,
        title: "YOURCREA - Expert Video Ads",
        des: "Unlock Sales Growth with Expert Video Ads Elevate Your Brand's Story with Compelling Visuals",
        img: "/yourcrea.webp",
        iconLists: ["typescript", "next.js", "shadcn ui", "tailwindcss", "swiperjs"],
        link: "https://yourcrea.com",
    },
    {
        id: 3,
        title: "Architect Portfolio ",
        des: "A beautifully designed portfolio for an architect. It's fully responsive and fully dynamic.",
        img: "/yassmina-portfolio.webp",
        iconLists: ["next.js", "tailwindcss", "swiperjs", "framer-motion", "contentful"],
        link: "https://archi-portfolio.vercel.app/projects",
    },
    {
        id: 4,
        title: "TubeGiffer - Youtube Gifs Generator",
        des: "A fun personal project that helps users create clips from youtube videos without downloading the video",
        img: "/tubegiffer.webp",
        iconLists: ["nodeJs", "react", "tailwindcss", "expressJs", "ffmpeg"],
        link: "https://youtubememe.com/",
    },
];

export const testimonials = [
    {
        icon: "/re.svg",
        title: "React",
    },
    {
        icon: "/re.svg",
        title: "React",
    },
    {
        icon: "/re.svg",
        title: "React",
    },
    {
        icon: "/re.svg",
        title: "React",
    },
    {
        icon: "/re.svg",
        title: "React",
    },
    {
        icon: "/re.svg",
        title: "React",
    },
];

export const socialMedia = [
    {
        name: "github",
        link: "https://github.com/polymahh",
        img: "/git.svg",
    },
    {
        name: "discord",
        link: "https://discordapp.com/users/polymadd",
        img: "/twit.svg",
    },
    {
        name: "linkedin",
        link: "https://www.linkedin.com/in/othmane-elkantaoui-356a91174/",
        img: "/link.svg",
    },
];
