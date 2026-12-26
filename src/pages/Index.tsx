import { CSSProperties, useRef, useState } from "react";
import { Link } from "react-router-dom";
import headshot from "@/assets/photos/headshot.webp";
import { SEO } from "@/components/SEO";
import { EMAIL, PROFILE, PROJECTS, SOCIALS, WORK } from "@/data/portfolio";
import { clamp, Label, Mixed, Plus, Quad, useScroll } from "@/site/bits";
import { Cover } from "@/site/Cover";
import { MoreProjects } from "@/site/MoreProjects";
import { ArtName, Pixel } from "@/site/pixel";
import { slug } from "@/site/projects";
import { Services } from "@/site/Services";
import { Snake } from "@/site/Snake";
import { WorkWithMe } from "@/site/WorkWithMe";

const ICONS: { label: string; art: ArtName; tile: string; className: string }[] = [
	{ label: "GitHub", art: "github", tile: "#3d444d", className: "col-start-2 row-start-1" },
	{ label: "LinkedIn", art: "linkedin", tile: "#2f7fc1", className: "col-start-1 row-start-5 md:row-start-3" },
	{ label: "Instagram @explainedbyashish", art: "instagram", tile: "#ee5a8f", className: "col-start-4 row-start-6 md:col-start-6 md:row-start-4" },
];

const Digit = ({ value, i }: { value: string; i: number }) => (
	<span className="digit" style={{ "--n": value, "--i": i } as CSSProperties}>
		<span>{Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}</span>
	</span>
);

function Hero() {
	const [playing, setPlaying] = useState(false);
	const year = String(new Date().getFullYear());

	return (
		<section className="px-5 pt-24 md:px-7 md:pt-[118px]">
			<div className="relative">
				<div aria-hidden className="cells cells-hero">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
				<div className="hero-items">
					<button type="button" onClick={() => setPlaying(true)} aria-label="Play snake" className="snake-cell col-start-1 row-start-1">
						<Pixel name="snakeWord" className="w-[46%]" />
					</button>
					{ICONS.map((s) => (
						<a key={s.label} href={SOCIALS.find((x) => x.label === s.label)!.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`icon-cell ${s.className}`}>
							<Pixel name={s.art} tile={s.tile} className="w-11" />
						</a>
					))}
					<a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} className="icon-cell col-start-3 row-start-5 md:row-start-4">
						<Pixel name="mail" tile="#f6e7c8" className="w-11" />
					</a>
					<Quad className="col-start-3 row-start-1 md:col-start-4"><Plus /><Plus /><Plus /><Plus /></Quad>
					<Quad className="col-start-4 row-start-1 md:col-start-5">{[...year].map((d, i) => <Digit key={i} value={d} i={i} />)}</Quad>
					<Quad className="col-start-4 row-start-5 md:col-start-6 md:row-start-2"><Plus /><Plus /><Plus /><Plus /></Quad>
					<Quad className="col-start-1 row-start-6 md:col-start-2 md:row-start-4"><Plus /><Plus /><Plus /><Plus /></Quad>
					<p className="side-label col-start-6 row-start-1">Data &<br />Backend</p>
					<h1 className="hero-name"><Mixed rise>A_sh_ish Gu_le_ria</Mixed></h1>
					<p className="hero-tagline">Software engineer at {WORK.company}. I also <a href="#hire">freelance and make animation videos</a> for startups</p>
					<a href="#projects" aria-label="Scroll to projects" className="icon-cell arrow-cell col-start-4 row-start-4 md:col-start-6 md:row-start-3">
						<Pixel name="arrow" className="w-[42%]" />
					</a>
					<div aria-hidden className="icon-cell col-start-2 row-start-6 text-[var(--mute)] md:col-start-5 md:row-start-4"><Pixel name="star" className="w-[34%] animate-[spin_14s_linear_infinite]" /></div>
				</div>
			</div>
			{playing && <Snake onClose={() => setPlaying(false)} />}
		</section>
	);
}

const Work = () => (
	<section id="projects" aria-label="Projects" className="work">
		{PROJECTS.filter((p) => p.featured).map((p) => (
			<Link key={p.name} to={`/projects/${slug(p.name)}`} className="work-card">
				<Cover name={p.name} />
				<h2 className="mt-5 font-display text-[34px] leading-tight">{p.name}</h2>
				<p className="mt-4 border-t border-[var(--line)] pt-4 font-mono text-[13px] uppercase text-[var(--mute)]">{p.tags.slice(0, 3).join(" / ")}</p>
			</Link>
		))}
	</section>
);

/** Words darken one after another as the paragraph scrolls through the screen. */
function About() {
	const ref = useRef<HTMLParagraphElement>(null);
	useScroll(() => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const vh = window.innerHeight;
		el.style.setProperty("--read", String(clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0, 1) * el.childElementCount));
	});
	return (
		<section className="grid gap-8 px-5 pt-32 md:grid-cols-3 md:px-7 md:pt-44">
			<div>
				<Label>About me</Label>
				<img src={headshot} alt="Ashish Guleria" width={800} height={880} loading="lazy" className="mt-8 h-auto w-3/5 max-w-[320px] rounded-[3px] md:w-[78%]" />
			</div>
			<div className="md:col-span-2">
				<p ref={ref} className="read text-[clamp(24px,2.9vw,46px)] leading-[1.28] tracking-[-0.02em]">
					{PROFILE.summary.split(" ").map((w, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>)}
				</p>
				<dl className="mt-14 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
					{WORK.metrics.map((m) => (
						<div key={m.label} className="flex flex-col-reverse justify-end gap-2 bg-[var(--cell)] p-5">
							<dt className="font-mono text-[13px] uppercase text-[var(--mute)]">{m.label}</dt>
							<dd className="font-display text-5xl">{m.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}

const Index = () => (
	<>
		<SEO
			title="Ashish Guleria | Software Engineer"
			description="Ashish Guleria is a software engineer at Maropost who also takes freelance builds and makes animation videos for startups."
		/>
		<Hero />
		<Work />
		<MoreProjects />
		<About />
		<WorkWithMe />
		<Services />
	</>
);

export default Index;
