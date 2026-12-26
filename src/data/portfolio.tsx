import { Boxes, Database, Github, Instagram, Layers, Linkedin, Rss } from "lucide-react";
import type { IconType } from "react-icons";
import { FaXTwitter } from "react-icons/fa6";
import {
	SiCplusplus, SiCss3, SiExpress, SiFlask, SiFramer, SiGeeksforgeeks, SiGit, SiGithub, SiGo,
	SiGooglegemini, SiHtml5, SiJavascript, SiLeetcode, SiLinux, SiMongodb, SiMysql, SiNextdotjs,
	SiNodedotjs, SiOpencv, SiPandas, SiPostgresql, SiPython, SiReact, SiRedis, SiSentry,
	SiTailwindcss, SiTimescale, SiTypescript,
} from "react-icons/si";
import type { ArtName } from "@/site/pixel";

export const SOCIALS: { href: string; label: string; icon: IconType }[] = [
	{ href: "https://www.linkedin.com/in/ashish-guleria04/", label: "LinkedIn", icon: Linkedin as IconType },
	{ href: "https://github.com/ashishguleria04", label: "GitHub", icon: Github as IconType },
	{ href: "https://www.instagram.com/explainedbyashish/", label: "Instagram @explainedbyashish", icon: Instagram as IconType },
	{ href: "https://www.instagram.com/ashishjusthopesitgetsbetter/", label: "Instagram @ashishjusthopesitgetsbetter", icon: Instagram as IconType },
	{ href: "https://x.com/ashishguleria_", label: "X (Twitter)", icon: FaXTwitter },
	{ href: "https://leetcode.com/u/aashiishh_/", label: "LeetCode", icon: SiLeetcode },
	{ href: "https://www.geeksforgeeks.org/user/ashishguleria04/", label: "GeeksforGeeks", icon: SiGeeksforgeeks },
	{ href: "https://codolio.com/profile/ashishguleria", label: "Codolio", icon: Boxes as IconType },
	{ href: "https://aashiishh.hashnode.dev/", label: "Blog", icon: Rss as IconType },
];

export const EMAIL = "guleriaashish85@gmail.com";
// Sample videos live here.
export const SAMPLES = { handle: "@explainedbyashish", href: "https://www.instagram.com/explainedbyashish/" };
export const BLOG_URL = "https://aashiishh.hashnode.dev/";

// The public copy on Drive (phone number masked). Replace the file there and
// every resume link picks it up.
const RESUME_ID = "1AfCCeVgSXvhjuefcNG3TWm5yYhpFj8uv";
export const RESUME = {
	view: `https://drive.google.com/file/d/${RESUME_ID}/view`,
	embed: `https://drive.google.com/file/d/${RESUME_ID}/preview`,
	download: `https://drive.google.com/uc?export=download&id=${RESUME_ID}`,
};

export const PROFILE = {
	name: "Ashish Guleria",
	role: "Junior Software Engineer",
	company: "Maropost",
	location: "Mohali, India",
	summary:
		"Software Engineer at Maropost, building backend data systems, ingestion pipelines, and analytics workflows with Golang and Python. Experienced in full-stack development with TypeScript, React, and Next.js, including AI-powered applications, real-time synchronization, and performance-focused backend implementations.",
};

export interface Metric {
	label: string;
	value: string;
}

export const WORK = {
	company: "Maropost",
	role: "Junior Software Engineer",
	period: "July 2026 – Present",
	location: "Mohali, India",
	stack: ["Go", "Python", "PostgreSQL", "TimescaleDB", "Redis", "Sentry"],
	metrics: [
		{ value: "100,000+", label: "records processed" },
		{ value: "5,000+", label: "stores synchronized" },
		{ value: "20+", label: "dashboard widgets backed" },
	] as Metric[],
	bullets: [
		"Built bronze- and silver-layer data ingestion pipelines using Golang and Python for 2+ internal data platforms, developing structured workflows for data ingestion, transformation, and downstream analytics.",
		"Developed backend data workflows and integrations using PostgreSQL, TimescaleDB, and Redis, supporting 20+ widgets across internal and merchant-facing analytics dashboards; leveraged Sentry for application monitoring and error tracking.",
		"Processed 100,000+ records and synchronized 5–10 years of historical data across 5,000+ stores, enabling large-scale historical analysis and actionable business insights.",
	],
};

/** What people can hire or message me for. `topic` preselects the contact form. */
export const OFFERS: { topic: string; art: ArtName; title: string; desc: string; samples: boolean }[] = [
	{
		topic: "video",
		art: "film",
		title: "Animation videos for startups",
		desc: "For founders. Tell me what your product does, and I'll help you turn it into an animated video.",
		samples: true,
	},
	{
		topic: "freelance",
		art: "code",
		title: "Freelance builds",
		desc: "Data pipelines, backends, analytics dashboards and full-stack web apps, in Go, Python, TypeScript and Next.js.",
		samples: false,
	},
	{
		topic: "content",
		art: "chat",
		title: "Content",
		desc: "I make videos that explain things. If there's a topic you want explained, send it over.",
		samples: true,
	},
];

export const EDUCATION = {
	school: "Chandigarh Engineering College, Jhanjeri",
	degree: "B.Tech. in Robotics and Artificial Intelligence",
	cgpa: "7.92",
	period: "2022 – 2026",
	location: "Mohali, Punjab",
	coursework: [
		"Data Structures and Algorithms",
		"Design and Analysis of Algorithms",
		"Computer Organization and Architecture",
		"Operating Systems",
		"Computer Networks",
		"Database Management Systems",
		"Introduction to Robotics and AI",
	],
};

export const DSA = { solved: "500+", rating: "1981", bestRank: "47" };

export const ACHIEVEMENTS = [
	{ title: "500+ DSA problems solved", detail: "Across LeetCode (rating 1981, top contest rank 47), GeeksforGeeks, and Codolio." },
	{ title: "1st Place, Project Display", detail: "February 2024" },
	{ title: "2nd Place, Declamation", detail: "October 2023" },
	{ title: "Introduction to Generative AI", detail: "Google Cloud certification" },
];

export const LEADERSHIP = [
	{ title: "President, Mind Benders Club", detail: "Led club activities, organized Sahityam (Feb 2025), and coordinated workshops for 2,000+ members." },
	{ title: "Core Member, Model United Nations Club", detail: "Supported planning, coordination, and execution of intra-college MUN events." },
	{ title: "Volunteer, D4 Community", detail: "Supported community initiatives and outreach programs." },
];

export interface Project {
	name: string;
	desc: string;
	url?: string;
	demoUrl?: string;
	tags: string[];
	highlights?: string[];
	featured?: boolean;
	/** Small builds, listed on the Collection page instead of the home page. */
	small?: boolean;
}

export const PROJECTS: Project[] = [
	{
		name: "MockSocial",
		desc: "A modular social-media mockup generator with AI-assisted chat generation.",
		url: "https://github.com/ashishguleria04/MockSocial",
		demoUrl: "https://mock-social.vercel.app/",
		tags: ["Next.js", "Zustand", "Tailwind CSS", "Framer Motion", "Gemini API"],
		highlights: [
			"Engineered Gemini AI-assisted chat generation, real-time pixel-perfect previews, and high-resolution 2x PNG/GIF exports; attracted 5,000+ visitors.",
			"Designed centralized Zustand state management and URL-state compression to keep mockup configurations lightweight and shareable.",
		],
		featured: true,
	},
	{
		name: "IdeaLab",
		desc: "A Notion-inspired productivity app with nested documents and real-time sync.",
		url: "https://github.com/ashishguleria04/IdeaLab",
		tags: ["Next.js", "React", "TypeScript", "Convex"],
		highlights: [
			"Built nested documents and real-time data synchronization, supporting more than 20 concurrent users in collaborative workspaces.",
			"Implemented the backend with Convex and optimized server-side rendering and data caching, reducing API call frequency by 30%.",
		],
		featured: true,
	},
	{
		name: "SHEild",
		desc: "A workplace harassment detection system built on real-time computer vision.",
		url: "https://github.com/ashishguleria04/sexual-harassment",
		tags: ["Python", "OpenCV", "Geolocation API"],
		highlights: [
			"Developed a real-time surveillance prototype using Python and OpenCV, integrating an ML model that achieved 80% accuracy in identifying potential threats.",
			"Integrated a Geolocation API to help users discover and connect with more than 20 local emergency services across India.",
		],
		featured: true,
	},
	{
		name: "Solvarch",
		desc: "A free, open technical-interview prep platform — solve DSA problems in an in-browser Monaco editor with automated judge verdicts, plus system design and CS fundamentals, no sign-up or database required.",
		url: "https://github.com/ashishguleria04/solvarch",
		demoUrl: "https://solvarch.vercel.app",
		tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
		featured: true,
	},
	{
		name: "WealthSense AI",
		desc: "A generative-UI financial planning assistant — instead of plain-text advice, it renders live, interactive tools (SIP calculators, expense trackers, goal cards) tailored to each user's context.",
		url: "https://github.com/ashishguleria04/WealthSense-AI",
		demoUrl: "https://wealthsense-ai.vercel.app",
		tags: ["Next.js", "Tambo AI", "Tailwind CSS", "Framer Motion"],
	},
	{
		name: "Advanced B2B Billing",
		desc: "A production-ready starter kit for B2B SaaS — Stripe billing, multi-tenancy, and team management out of the box.",
		tags: ["Next.js", "Stripe", "Drizzle", "Tailwind CSS"],
	},
	{
		name: "Quantalyze Habit Tracker",
		desc: "A minimalistic habit tracker designed to optimize vitality, focus, discipline, and social connection.",
		url: "https://github.com/ashishguleria04/quantalyze-habit-tracker",
		demoUrl: "https://quantalyze-habit-tracker.vercel.app",
		tags: ["React", "TypeScript", "Tailwind CSS"],
	},
	{
		name: "Curio",
		desc: "A sleek platform that sparks curiosity with a scrollable feed and a rabbit-hole 'Deep Dive' mode for endless exploration.",
		url: "https://github.com/ashishguleria04/CurioDive",
		tags: ["React", "Node.js"],
	},
	{
		name: "Multimodal Vision Language Model",
		desc: "Combines vision and language models for advanced multimodal AI applications.",
		url: "https://github.com/ashishguleria04/Multimodal-Vision-Language-Model",
		tags: ["Python", "AI"],
	},
	{
		name: "Project Certify",
		desc: "A decentralized certificate generator and verifier built on blockchain technology for tamper-proof credentialing.",
		url: "https://github.com/ashishguleria04/Project-Certify",
		tags: ["Python", "Flask", "Blockchain"],
	},
	{
		name: "Login Page (Tailwind CSS)",
		small: true,
		desc: "A beautiful, responsive login page built with Tailwind CSS and React.",
		url: "https://github.com/ashishguleria04/loginpage-tailwindcss",
		tags: ["React", "Tailwind CSS"],
	},
	{
		name: "Website Performance Analyzer Extension",
		desc: "A browser extension to analyze and improve website performance metrics.",
		url: "https://github.com/ashishguleria04/Website-Performance-Analyzer-Extension",
		tags: ["JavaScript", "Extension"],
	},
	{
		name: "HeySpeakers",
		desc: "A web app for organizing and managing speaker sessions and events.",
		url: "https://github.com/ashishguleria04/heyspeakers",
		tags: ["React"],
	},
	{
		name: "Editro Flask Image Editor",
		desc: "A simple image editor built with Flask for quick edits and filters.",
		url: "https://github.com/ashishguleria04/Editro-Flask-Img-Editor",
		tags: ["Python", "Flask"],
	},
	{
		name: "Simple Ad Blocker",
		small: true,
		desc: "A lightweight browser extension to block intrusive ads.",
		url: "https://github.com/ashishguleria04/simple-ad-blocker",
		tags: ["JavaScript", "Extension"],
	},
	{
		name: "Straight Line in Python",
		small: true,
		desc: "A Python tool to plot and analyze straight lines and their equations.",
		url: "https://github.com/ashishguleria04/Straight-Line-In-Python",
		tags: ["Python"],
	},
	{
		name: "Python QR Code Generator",
		small: true,
		desc: "Generate QR codes easily with this Python-based tool.",
		url: "https://github.com/ashishguleria04/python-QR-Code-Generator",
		tags: ["Python"],
	},
	{
		name: "Python Chatbot",
		small: true,
		desc: "An interactive chatbot built in Python for basic conversations.",
		url: "https://github.com/ashishguleria04/Python-Chatbot",
		tags: ["Python"],
	},
	{
		name: "Snake Game",
		small: true,
		desc: "Classic snake game recreated in Python with a modern UI.",
		url: "https://github.com/ashishguleria04/snake-game",
		tags: ["Python"],
	},
	{
		name: "Odin Landing Page",
		small: true,
		desc: "A clean and responsive landing page project for The Odin Project curriculum.",
		url: "https://github.com/ashishguleria04/odin-landing-page",
		tags: ["HTML", "CSS"],
	},
];

export interface Skill {
	name: string;
	icon?: IconType;
}

export const SKILL_CATEGORIES: { category: string; skills: Skill[] }[] = [
	{
		category: "Languages",
		skills: [
			{ name: "Go", icon: SiGo },
			{ name: "Python", icon: SiPython },
			{ name: "C++", icon: SiCplusplus },
			{ name: "TypeScript", icon: SiTypescript },
			{ name: "JavaScript", icon: SiJavascript },
			{ name: "SQL", icon: Database as IconType },
			{ name: "HTML", icon: SiHtml5 },
			{ name: "CSS", icon: SiCss3 },
		],
	},
	{
		category: "Frameworks",
		skills: [
			{ name: "React", icon: SiReact },
			{ name: "Next.js", icon: SiNextdotjs },
			{ name: "Node.js", icon: SiNodedotjs },
			{ name: "Express.js", icon: SiExpress },
			{ name: "Flask", icon: SiFlask },
		],
	},
	{
		category: "Databases & Storage",
		skills: [
			{ name: "PostgreSQL", icon: SiPostgresql },
			{ name: "TimescaleDB", icon: SiTimescale },
			{ name: "MySQL", icon: SiMysql },
			{ name: "MongoDB", icon: SiMongodb },
			{ name: "Redis", icon: SiRedis },
			{ name: "Convex", icon: Layers as IconType },
		],
	},
	{
		category: "Libraries",
		skills: [
			{ name: "Zustand", icon: Boxes as IconType },
			{ name: "Tailwind CSS", icon: SiTailwindcss },
			{ name: "Framer Motion", icon: SiFramer },
			{ name: "Pandas", icon: SiPandas },
			{ name: "OpenCV", icon: SiOpencv },
		],
	},
	{
		category: "Developer Tools",
		skills: [
			{ name: "Git", icon: SiGit },
			{ name: "GitHub", icon: SiGithub },
			{ name: "Linux", icon: SiLinux },
			{ name: "Sentry", icon: SiSentry },
			{ name: "Gemini API", icon: SiGooglegemini },
		],
	},
];
