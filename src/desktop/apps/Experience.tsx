import { ReactNode, useEffect, useState } from "react";
import { ACHIEVEMENTS, EDUCATION, LEADERSHIP, WORK } from "@/data/portfolio";
import type { AppProps } from "../Desktop";
import { Figure, Sidebar, Tag } from "./parts";

function Heading({ title, sub, meta }: { title: string; sub: string; meta?: string }) {
	return (
		<header>
			<h3 className="font-display text-[34px] italic leading-tight">{title}</h3>
			<p className="mt-0.5 text-[17px] font-medium">{sub}</p>
			{meta && <p className="mt-0.5 text-[15px] italic text-muted-foreground">{meta}</p>}
		</header>
	);
}

function Entries({ items }: { items: { title: string; detail: string }[] }) {
	return (
		<ul className="mt-5 divide-y divide-ink/40">
			{items.map((i) => (
				<li key={i.title} className="py-3.5">
					<h4 className="text-[17px] font-medium">{i.title}</h4>
					<p className="mt-0.5 max-w-prose text-[15.5px] leading-relaxed text-muted-foreground">{i.detail}</p>
				</li>
			))}
		</ul>
	);
}

const SECTIONS: Record<string, ReactNode> = {
	Work: (
		<>
			<Heading title={WORK.company} sub={WORK.role} meta={`${WORK.period}, ${WORK.location}`} />
			<dl className="mt-5 grid grid-cols-3 gap-4 border-y border-ink/40 py-4">
				{WORK.metrics.map((m) => (
					<div key={m.label} className="flex flex-col-reverse justify-end">
						<dt className="text-[14.5px] leading-snug text-muted-foreground">{m.label}</dt>
						<dd className="font-display text-[34px] leading-tight tabular-nums max-md:text-2xl"><Figure value={m.value} /></dd>
					</div>
				))}
			</dl>
			<ul className="mt-5 max-w-prose list-disc space-y-3 pl-4 text-[15.5px] leading-relaxed marker:text-muted-foreground">
				{WORK.bullets.map((b) => <li key={b}>{b}</li>)}
			</ul>
			<ul aria-label="Stack" className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">{WORK.stack.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
		</>
	),
	Education: (
		<>
			<Heading title={EDUCATION.school} sub={EDUCATION.degree} meta={`${EDUCATION.period}, ${EDUCATION.location}`} />
			<p className="mt-5 text-base">CGPA <span className="font-semibold tabular-nums">{EDUCATION.cgpa}</span></p>
			<h4 className="mt-5 text-[17px] font-medium">Relevant coursework</h4>
			<ul className="mt-2 list-disc space-y-1.5 pl-4 text-[15.5px] marker:text-muted-foreground">
				{EDUCATION.coursework.map((c) => <li key={c}>{c}</li>)}
			</ul>
		</>
	),
	Achievements: (
		<>
			<Heading title="Achievements" sub="Problem solving, competitions and certifications" />
			<Entries items={ACHIEVEMENTS} />
		</>
	),
	Leadership: (
		<>
			<Heading title="Leadership" sub="Clubs and community work" />
			<Entries items={LEADERSHIP} />
		</>
	),
};

export function Experience({ target, rev }: AppProps) {
	const [section, setSection] = useState(target ?? "Work");
	useEffect(() => {
		if (target) setSection(target);
	}, [target, rev]);
	return (
		<div className="flex h-full max-md:flex-col">
			<Sidebar label="Sections" items={Object.keys(SECTIONS).map((id) => ({ id }))} value={section} onChange={setSection} />
			<article key={section} className="min-w-0 flex-1 overflow-y-auto p-7 max-md:p-5">{SECTIONS[section]}</article>
		</div>
	);
}
