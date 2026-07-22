import { Mail, Linkedin, Github, FileText, BookOpen } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import {
	SiLeetcode,
	SiGeeksforgeeks,
	SiReact,
	SiNodedotjs,
	SiTypescript,
	SiPython,
	SiFlask,
	SiTailwindcss,
	SiFramer,
	SiGit,
	SiHtml5,
	SiCss3,
	SiJavascript,
	SiPostgresql,
	SiMongodb,
	SiNextdotjs,
} from "react-icons/si";

export const SOCIALS = [
	{
		href: "mailto:guleriaashish85@gmail.com",
		label: "Email",
		icon: <Mail className="size-6" />,
	},
	{
		href: "https://www.linkedin.com/in/ashish-guleria04/",
		label: "LinkedIn",
		icon: <Linkedin className="size-6" />,
	},
	{
		href: "https://github.com/ashishguleria04",
		label: "GitHub",
		icon: <Github className="size-6" />,
	},
	{
		href: "https://x.com/ashishguleria_",
		label: "X (Twitter)",
		icon: <FaXTwitter className="size-6" />,
	},
	{
		href: "https://leetcode.com/u/aashiishh_/",
		label: "LeetCode",
		icon: <SiLeetcode className="size-6" />,
	},
	{
		href: "https://www.geeksforgeeks.org/user/ashishguleria04/",
		label: "GeeksforGeeks",
		icon: <SiGeeksforgeeks className="size-6" />,
	},
];

export interface Metric {
	label: string;
	value: string;
}

// Credibility band shown between the hero and projects. Tweak these to taste.
export const STATS: Metric[] = [
	{ value: "20+", label: "Projects Built" },
	{ value: "3+", label: "Years Coding" },
	{ value: "6+", label: "Live Demos" },
	{ value: "48★", label: "GitHub Stars" },
];

export interface Project {
	name: string;
	desc: string;
	url: string;
	demoUrl?: string;
	tags: string[];
	metrics?: Metric[];
}

export const ADVANCED_PROJECTS: Project[] = [
	{
		name: "Solvarch",
		desc: "A free, open technical-interview prep platform — solve DSA problems in an in-browser Monaco editor with automated judge verdicts, plus system design and CS fundamentals, no sign-up or database required.",
		url: "https://github.com/ashishguleria04/solvarch",
		demoUrl: "https://solvarch.vercel.app",
		tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
		metrics: [
			{ label: "DSA Problems", value: "150" },
			{ label: "Topics", value: "15" },
		],
	},
	{
		name: "WealthSense AI",
		desc: "A generative-UI financial planning assistant — instead of plain-text advice, it renders live, interactive tools (SIP calculators, expense trackers, goal cards) tailored to each user's context.",
		url: "https://github.com/ashishguleria04/WealthSense-AI",
		demoUrl: "https://wealthsense-ai.vercel.app",
		tags: ["Next.js", "Tambo AI", "Tailwind", "Framer Motion"],
	},
	{
		name: "Advanced B2B Billing",
		desc: "A production-ready starter kit for B2B SaaS — Stripe billing, multi-tenancy, and team management out of the box.",
		url: "https://github.com/ashishguleria04/Advanced-B2B-Billing",
		tags: ["Next.js", "Stripe", "Drizzle", "Tailwind"],
	},
	{
		name: "MockSocial",
		desc: "A high-fidelity social media and chat mockup tool for developers and designers to storyboard UI fast.",
		url: "https://github.com/ashishguleria04/MockSocial",
		demoUrl: "https://mock-social.ashishguleria.tech/",
		tags: ["Next.js", "Tailwind", "Framer Motion"],
		metrics: [{ label: "GitHub Stars", value: "48" }],
	},
	{
		name: "Quantalyze Habit Tracker",
		desc: "A minimalistic habit tracker designed to optimize vitality, focus, discipline, and social connection.",
		url: "https://github.com/ashishguleria04/quantalyze-habit-tracker",
		demoUrl: "https://quantalyze-habit-tracker.vercel.app",
		tags: ["React", "TypeScript", "Tailwind"],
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
		name: "IdeaLab",
		desc: "A Notion-inspired collaborative workspace for organizing ideas, tasks, and projects with real-time sync.",
		url: "https://github.com/ashishguleria04/IdeaLab",
		tags: ["Next.js", "Convex", "Tailwind"],
	},
	{
		name: "SHEild – Women Safety at Workplaces",
		desc: "An AI-driven safety tool that uses computer vision to detect incidents from CCTV feeds and sends automated alerts with snapshots and location details.",
		url: "https://github.com/ashishguleria04/sexual-harassment",
		tags: ["React", "Node.js"],
	},
];

export const INTERMEDIATE_PROJECTS: Project[] = [
	{
		name: "Login Page (Tailwind CSS)",
		desc: "A beautiful, responsive login page built with Tailwind CSS and React.",
		url: "https://github.com/ashishguleria04/loginpage-tailwindcss",
		tags: ["React", "Tailwind"],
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
		desc: "A lightweight browser extension to block intrusive ads.",
		url: "https://github.com/ashishguleria04/simple-ad-blocker",
		tags: ["JavaScript", "Extension"],
	},
];

export const BASIC_PROJECTS: Project[] = [
	{
		name: "Straight Line in Python",
		desc: "A Python tool to plot and analyze straight lines and their equations.",
		url: "https://github.com/ashishguleria04/Straight-Line-In-Python",
		tags: ["Python"],
	},
	{
		name: "Python QR Code Generator",
		desc: "Generate QR codes easily with this Python-based tool.",
		url: "https://github.com/ashishguleria04/python-QR-Code-Generator",
		tags: ["Python"],
	},
	{
		name: "Python Chatbot",
		desc: "An interactive chatbot built in Python for basic conversations.",
		url: "https://github.com/ashishguleria04/Python-Chatbot",
		tags: ["Python"],
	},
	{
		name: "Snake Game",
		desc: "Classic snake game recreated in Python with a modern UI.",
		url: "https://github.com/ashishguleria04/snake-game",
		tags: ["Python"],
	},
	{
		name: "Odin Landing Page",
		desc: "A clean and responsive landing page project for The Odin Project curriculum.",
		url: "https://github.com/ashishguleria04/odin-landing-page",
		tags: ["HTML", "CSS"],
	},
];

export interface Skill {
	name: string;
	icon: JSX.Element;
}

export interface SkillCategory {
	category: string;
	skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
	{
		category: "Languages",
		skills: [
			{ name: "TypeScript", icon: <SiTypescript size={20} /> },
			{ name: "JavaScript", icon: <SiJavascript size={20} /> },
			{ name: "Python", icon: <SiPython size={20} /> },
		],
	},
	{
		category: "Frontend",
		skills: [
			{ name: "React", icon: <SiReact size={20} /> },
			{ name: "Next.js", icon: <SiNextdotjs size={20} /> },
			{ name: "Tailwind CSS", icon: <SiTailwindcss size={20} /> },
			{ name: "Framer Motion", icon: <SiFramer size={20} /> },
			{ name: "HTML5", icon: <SiHtml5 size={20} /> },
			{ name: "CSS3", icon: <SiCss3 size={20} /> },
		],
	},
	{
		category: "Backend & Data",
		skills: [
			{ name: "Node.js", icon: <SiNodedotjs size={20} /> },
			{ name: "Flask", icon: <SiFlask size={20} /> },
			{ name: "PostgreSQL", icon: <SiPostgresql size={20} /> },
			{ name: "MongoDB", icon: <SiMongodb size={20} /> },
		],
	},
	{
		category: "Tooling",
		skills: [{ name: "Git", icon: <SiGit size={20} /> }],
	},
];

// Flat, ordered list reused by the hero tech-stack marquee — keeps skills
// defined in a single place (SKILL_CATEGORIES).
export const TECH_STACK: Skill[] = SKILL_CATEGORIES.flatMap((c) => c.skills);
