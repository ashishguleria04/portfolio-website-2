import { Github, Linkedin } from "lucide-react";
import portrait from "@/assets/portrait.webp";
import { Project, SKILL_CATEGORIES } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { drawingUrl } from "./drawings";
import type { AppId } from "./windows";

export type IconId = AppId | "github" | "linkedin";

const LOGOS = { github: Github, linkedin: Linkedin };

export function AppIcon({ id, className }: { id: IconId; className?: string }) {
	const own = id !== "about" && id !== "github" && id !== "linkedin";
	const Logo = id === "github" || id === "linkedin" ? LOGOS[id] : undefined;
	return (
		<span aria-hidden className={cn("relative block size-full", className)}>
			<img src={drawingUrl(own ? id : "tile")} alt="" draggable={false} className="drawn size-full" />
			{id === "about" && <img src={portrait} alt="" draggable={false} className="absolute inset-[11%] size-[78%] rounded-[18%] object-cover" />}
			{Logo && <Logo strokeWidth={1.6} className="absolute inset-[25%] size-1/2" />}
		</span>
	);
}

const SKILL_ICONS = new Map(SKILL_CATEGORIES.flatMap((c) => c.skills).map((s) => [s.name, s.icon]));

export function FolderIcon({ project, className }: { project: Project; className?: string }) {
	const Glyph = project.icon ?? project.tags.map((t) => SKILL_ICONS.get(t)).find(Boolean);
	return (
		<span aria-hidden className={cn("relative block aspect-[64/52]", className)}>
			<img src={drawingUrl("folder")} alt="" draggable={false} className="drawn size-full" />
			{Glyph && <Glyph className="absolute left-1/2 top-[64%] size-[30%] -translate-x-1/2 -translate-y-1/2 opacity-80" />}
		</span>
	);
}
