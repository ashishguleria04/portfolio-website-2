import { Link, useParams } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { PROJECTS } from "@/data/portfolio";
import { A, Label, Roll } from "@/site/bits";
import { Cover } from "@/site/Cover";
import { slug } from "@/site/projects";
import NotFound from "./NotFound";

const FEATURED = PROJECTS.filter((p) => p.featured);

export default function ProjectPage() {
	const { name } = useParams();
	const i = FEATURED.findIndex((p) => slug(p.name) === name);
	if (i < 0) return <NotFound />;
	const p = FEATURED[i];
	const next = FEATURED[(i + 1) % FEATURED.length];

	return (
		<article className="px-5 pt-32 md:px-7 md:pt-52">
			<SEO title={`${p.name} | Ashish Guleria`} description={p.desc} />
			<h1 className="text-center font-display text-[clamp(64px,12vw,180px)] leading-none tracking-[-0.03em]">{p.name}</h1>
			<Cover name={p.name} className="mt-14 md:mt-24 md:aspect-[2/1]" />
			<div className="mt-16 max-w-[62ch] space-y-7 text-[clamp(20px,2.1vw,32px)] leading-[1.32] tracking-[-0.015em] md:mt-28">
				<p>{p.desc}</p>
				{p.highlights?.map((h) => <p key={h}>{h}</p>)}
			</div>
			<div className="mt-16 grid gap-10 sm:grid-cols-3">
				<div>
					<Label className="text-[var(--mute)]">Stack</Label>
					<ul className="mt-5 space-y-1.5">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
				</div>
				<div>
					<Label className="text-[var(--mute)]">Links</Label>
					<ul className="mt-5 space-y-1.5">
						{p.demoUrl && <li><A href={p.demoUrl} className="underline underline-offset-4">{new URL(p.demoUrl).host}</A></li>}
						{p.url && <li><A href={p.url} className="underline underline-offset-4">Source on GitHub</A></li>}
					</ul>
				</div>
			</div>
			<Link to={`/projects/${slug(next.name)}`} className="mt-28 block border-t border-[var(--line)] pt-8 md:mt-40">
				<span className="font-mono text-[13px] uppercase text-[var(--mute)]">( Next project )</span>
				<span className="mt-3 block font-display text-[clamp(48px,7vw,104px)] italic leading-none"><Roll>{next.name}</Roll></span>
			</Link>
		</article>
	);
}
