import { ChevronLeft, Github, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { Project, PROJECTS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FolderIcon } from "../AppIcon";
import type { AppProps } from "../Desktop";
import { useWindowActions } from "../windows";
import { Btn, LinkBtn, Sidebar, Tag } from "./parts";

const FILTERS: Record<string, (p: Project) => boolean> = {
	Featured: (p) => !!p.featured,
	"All Projects": () => true,
	"Live Demos": (p) => !!p.demoUrl,
	"Next.js": (p) => p.tags.includes("Next.js"),
	React: (p) => p.tags.includes("React"),
	Python: (p) => p.tags.includes("Python"),
	Extensions: (p) => p.tags.includes("Extension"),
};

function Detail({ project, onBack }: { project: Project; onBack: () => void }) {
	const { open } = useWindowActions();
	return (
		<section aria-label={project.name} className="shrink-0 overflow-y-auto border-ink/40 p-6 max-md:flex-1 md:w-[350px] md:border-l">
			<button type="button" onClick={onBack} className="-ml-1 mb-3 flex h-10 items-center text-base text-link md:hidden">
				<ChevronLeft aria-hidden className="size-4" /> All folders
			</button>
			<header className="flex items-center gap-4">
				<FolderIcon project={project} className="w-16 shrink-0" />
				<h3 className="font-display text-[28px] italic leading-tight">{project.name}</h3>
			</header>
			<p className="mt-3 text-[15.5px] leading-relaxed text-muted-foreground">{project.desc}</p>
			{project.highlights && (
				<ul className="mt-4 list-disc space-y-2.5 pl-4 text-[15px] leading-relaxed marker:text-muted-foreground">
					{project.highlights.map((h) => <li key={h}>{h}</li>)}
				</ul>
			)}
			<ul aria-label="Built with" className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
			<div className="mt-6 flex flex-wrap gap-3">
				{project.demoUrl && <Btn variant="primary" onClick={() => open("browser", project.demoUrl)}><Globe aria-hidden className="size-3.5" /> Open live demo</Btn>}
				{project.url ? <LinkBtn href={project.url}><Github aria-hidden className="size-3.5" /> View source</LinkBtn> : <p className="text-[15px] text-muted-foreground">Source isn't public.</p>}
			</div>
		</section>
	);
}

export function Projects({ target, rev }: AppProps) {
	const [filter, setFilter] = useState("Featured");
	const [selected, setSelected] = useState<string | undefined>(target);

	useEffect(() => {
		if (!target) return;
		setSelected(target);
		setFilter((f) => (FILTERS[f](PROJECTS.find((p) => p.name === target)!) ? f : "All Projects"));
	}, [target, rev]);

	const shown = PROJECTS.filter(FILTERS[filter]);
	const project = shown.find((p) => p.name === selected);

	return (
		<div className="flex h-full max-md:flex-col">
			<Sidebar
				label="Project filters"
				items={Object.entries(FILTERS).map(([id, test]) => ({ id, note: PROJECTS.filter(test).length }))}
				value={filter}
				onChange={(f) => { setFilter(f); setSelected(undefined); }}
			/>
			<ul className={cn("grid min-w-0 flex-1 auto-rows-min grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2 overflow-y-auto p-4", project && "max-md:hidden")}>
				{shown.map((p) => (
					<li key={p.name}>
						<button type="button" aria-pressed={p.name === selected} onClick={() => setSelected(p.name)} className="group flex w-full flex-col items-center gap-1 p-2 transition-transform hover:-translate-y-1">
							<span className={cn("p-2", p.name === selected && "tint bg-primary")}><FolderIcon project={p} className="w-[72px]" /></span>
							<span className={cn("px-1.5 text-center text-[14.5px] leading-snug", p.name === selected && "underline underline-offset-4")}>{p.name}</span>
						</button>
					</li>
				))}
			</ul>
			{project && <Detail key={project.name} project={project} onBack={() => setSelected(undefined)} />}
		</div>
	);
}
