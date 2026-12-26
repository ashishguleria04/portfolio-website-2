import { ReactNode, useRef } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { clamp, Label, useScroll } from "./bits";
import { ArtName, Pixel } from "./pixel";

const SKILLS = Object.fromEntries(SKILL_CATEGORIES.flatMap((c) => c.skills).map((s) => [s.name, s]));

function Tile({ art }: { art: ArtName }) {
	return <div aria-hidden className="tile"><Pixel name={art} px={5} /></div>;
}

/** Skills scattered around a big word. `slots` maps a cell of the 6x3 grid to a skill. */
function SkillGrid({ word, slots }: { word: string; slots: Record<number, string> }) {
	return (
		<div className="skills">
			<h3 className="skills-word">{word}</h3>
			<ul className="cells cells-3">
				{Array.from({ length: 18 }, (_, i) => {
					const skill = SKILLS[slots[i]];
					if (!skill) return <li key={i} aria-hidden className="empty" />;
					return (
						<li key={i} className="skill">
							{skill.icon && <skill.icon aria-hidden className="size-5" />}
							{skill.name}
						</li>
					);
				})}
			</ul>
		</div>
	);
}

const Statement = ({ label, children }: { label: string; children: ReactNode }) => (
	<div className="statement">
		<Label as="p">{label}</Label>
		<h2>{children}</h2>
	</div>
);

/** Scrolls sideways while pinned on wide screens, stacks on small ones. */
export function Services() {
	const wrap = useRef<HTMLElement>(null);
	const track = useRef<HTMLDivElement>(null);

	useScroll(() => {
		const w = wrap.current;
		const t = track.current;
		if (!w || !t) return;
		if (!window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) {
			w.style.height = "";
			t.style.transform = "";
			return;
		}
		const run = t.scrollWidth - document.documentElement.clientWidth;
		w.style.height = `${run + window.innerHeight}px`;
		const x = clamp(-w.getBoundingClientRect().top, 0, run);
		t.style.transform = `translate3d(${-x}px, 0, 0)`;
		t.style.setProperty("--spin", `${x / 5}deg`);
	});

	return (
		<section ref={wrap} aria-label="What I do" className="services">
			<div className="services-pin">
				<div ref={track} className="services-track">
					<div data-tone="blue" className="services-panel">
						<Statement label="Backend">Moving messy data through <em>fast</em> and <em>reliable</em> pipelines.</Statement>
						<Tile art="database" />
						<SkillGrid word="Backend" slots={{ 1: "Go", 3: "Python", 5: "PostgreSQL", 6: "TimescaleDB", 11: "Redis", 12: "SQL", 14: "MongoDB", 15: "Flask", 17: "Sentry" }} />
					</div>
					<div data-tone="red" className="services-panel">
						<Tile art="code" />
						<Statement label="Frontend">Finished with interfaces that feel <em>quick</em> and <em>clear</em>.</Statement>
						<Tile art="star" />
						<SkillGrid word="Frontend" slots={{ 0: "TypeScript", 2: "React", 5: "Next.js", 6: "Tailwind CSS", 11: "Framer Motion", 13: "Zustand", 14: "Convex", 16: "JavaScript" }} />
					</div>
				</div>
			</div>
		</section>
	);
}
