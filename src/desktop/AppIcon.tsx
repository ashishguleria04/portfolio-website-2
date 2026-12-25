import { Github, Linkedin } from "lucide-react";
import avatar from "@/assets/avatar.webp";
import { Project, SKILL_CATEGORIES } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { AppId } from "./windows";

export type IconId = AppId | "github" | "linkedin";

const TILE: Record<Exclude<IconId, "about">, string> = {
	experience: "from-white to-[#e4e6ec]",
	projects: "from-[#e9f4ff] to-[#b9dbff]",
	skills: "from-[#3a3d47] to-[#1a1c22]",
	resume: "from-[#fafafa] to-[#dcdfe6]",
	terminal: "from-[#33363d] to-[#0c0d10]",
	contact: "from-[#4fb8ff] to-[#0a62e6]",
	browser: "from-[#4fd6c4] to-[#0c7d86]",
	github: "from-[#3b414a] to-[#14171b]",
	linkedin: "from-[#2f87d8] to-[#0a56a0]",
};

const GLYPH: Record<Exclude<IconId, "about">, JSX.Element> = {
	// A career timeline: one bar per chapter.
	experience: (
		<g strokeLinecap="round" strokeWidth="6">
			<path d="M14 20h20" stroke="#ff5a52" />
			<path d="M22 32h22" stroke="#ffb02e" />
			<path d="M32 44h18" stroke="#1f8bff" />
			<path d="M11 10v44" stroke="#c3c7d1" strokeWidth="2" />
		</g>
	),
	projects: (
		<>
			<path d="M10 20a4 4 0 0 1 4-4h11l5 5h20a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#1777dd" />
			<path d="M10 28a3 3 0 0 1 3-3h38a3 3 0 0 1 3 3v17a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#52aef9" />
		</>
	),
	skills: (
		<>
			{["#ff5f57", "#febc2e", "#28c840", "#2f9bff", "#b57bff", "#ff7ab8", "#46d6c5", "#ff9a3c", "#e6e8ee"].map((c, i) => (
				<rect key={c} x={13 + (i % 3) * 14} y={13 + Math.floor(i / 3) * 14} width="10" height="10" rx="2.8" fill={c} />
			))}
		</>
	),
	resume: (
		<>
			<path d="M17 10h22l9 9v35H17z" fill="#fff" stroke="#b6bbc7" />
			<path d="M39 10l9 9h-9z" fill="#cfd4de" />
			<path d="M22 20h12" stroke="#1f6fe0" strokeWidth="3.4" strokeLinecap="round" />
			<path d="M22 28h20M22 34h20M22 40h20M22 46h13" stroke="#a5abb8" strokeWidth="2.2" strokeLinecap="round" />
		</>
	),
	terminal: <path d="M15 21l10 9-10 9M30 42h16" fill="none" stroke="#eafff0" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />,
	contact: (
		<>
			<rect x="10" y="17" width="44" height="31" rx="5" fill="#fff" />
			<path d="M12 20l17.5 15.500a4 4 0 0 0 5 0L52 20" fill="none" stroke="#2f83ea" strokeWidth="2.6" strokeLinecap="round" />
		</>
	),
	browser: (
		<g fill="none" stroke="#fff" strokeWidth="2.8">
			<circle cx="32" cy="32" r="20" />
			<ellipse cx="32" cy="32" rx="8.5" ry="20" />
			<path d="M13 25.500h38M13 38.500h38" />
		</g>
	),
	github: <Github x="15" y="15" width="34" height="34" color="#fff" strokeWidth={1.8} />,
	linkedin: <Linkedin x="16" y="15" width="32" height="32" color="#fff" fill="#fff" strokeWidth={0.6} />,
};

export function AppIcon({ id, className }: { id: IconId; className?: string }) {
	const shape = cn("block size-full rounded-[23%] shadow-[0_3px_8px_rgb(0_0_0/.3),inset_0_1px_0_rgb(255_255_255/.35)]", className);
	if (id === "about") return <img src={avatar} alt="" draggable={false} className={cn(shape, "object-cover")} />;
	return (
		<span aria-hidden className={cn(shape, "bg-gradient-to-b", TILE[id])}>
			<svg viewBox="0 0 64 64" className="size-full">
				{GLYPH[id]}
			</svg>
		</span>
	);
}

const SKILL_ICONS = new Map(SKILL_CATEGORIES.flatMap((c) => c.skills).map((s) => [s.name, s.icon]));

export function FolderIcon({ project, className }: { project: Project; className?: string }) {
	const Glyph = project.icon ?? project.tags.map((t) => SKILL_ICONS.get(t)).find(Boolean);
	return (
		<span aria-hidden className={cn("relative block aspect-[64/52]", className)}>
			<svg viewBox="0 0 64 52" className="size-full drop-shadow-[0_2px_3px_rgb(0_0_0/.25)]">
				<path d="M3 8a5 5 0 0 1 5-5h15l6 6h27a5 5 0 0 1 5 5v30H3z" fill="#1f7fe0" />
				<path d="M3 18a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v26a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#5ab3fa" />
				<path d="M4 18.500a3.5 3.5 0 0 1 3.5-3.500h49a3.5 3.5 0 0 1 3.5 3.5" fill="none" stroke="#a5d8ff" />
			</svg>
			{Glyph && <Glyph className="absolute left-1/2 top-[62%] size-[36%] -translate-x-1/2 -translate-y-1/2 text-[#1a69bf]" />}
		</span>
	);
}
