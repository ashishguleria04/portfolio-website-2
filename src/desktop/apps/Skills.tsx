import { useEffect, useState } from "react";
import { PROJECTS, SKILL_CATEGORIES, WORK } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { AppProps } from "../Desktop";
import { useWindowActions } from "../windows";
import { Btn } from "./parts";

export function Skills({ target, rev }: AppProps) {
	const { open } = useWindowActions();
	const [selected, setSelected] = useState(target ?? "Go");
	useEffect(() => {
		if (target) setSelected(target);
	}, [target, rev]);

	const atWork = WORK.stack.includes(selected);
	const projects = PROJECTS.filter((p) => p.tags.includes(selected));

	return (
		<div className="flex h-full flex-col">
			<div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6 max-md:p-4">
				{SKILL_CATEGORIES.map((c) => (
					<section key={c.category} aria-label={c.category} className="md:grid md:grid-cols-[150px_1fr] md:gap-4">
						<h3 className="text-base italic max-md:mb-2 md:pt-1.5 md:text-right">{c.category}</h3>
						<ul className="flex flex-wrap gap-2.5">
							{c.skills.map((s) => (
								<li key={s.name}>
									<button
										type="button"
										aria-pressed={s.name === selected}
										onClick={() => setSelected(s.name)}
										className={cn("frame-sm flex h-9 items-center gap-2 px-3.5 text-[15px] transition-transform hover:-translate-y-0.5 hover:-rotate-1 max-md:h-10", s.name === selected ? "tint bg-primary font-medium text-primary-foreground" : "bg-background hover:bg-secondary")}
									>
										<s.icon aria-hidden className="size-4" />
										{s.name}
									</button>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
			<footer aria-live="polite" className="min-h-[104px] shrink-0 border-t border-ink/40 bg-sidebar p-5">
				<h3 className="font-display text-xl italic">Where I've used {selected}</h3>
				<div className="mt-2 flex flex-wrap gap-2">
					{atWork && <Btn onClick={() => open("experience", "Work")}>{WORK.company}, day job</Btn>}
					{projects.map((p) => <Btn key={p.name} onClick={() => open("projects", p.name)}>{p.name}</Btn>)}
					{!atWork && !projects.length && <p className="text-[15px] text-muted-foreground">None of the projects on this site are tagged with it.</p>}
				</div>
			</footer>
		</div>
	);
}
