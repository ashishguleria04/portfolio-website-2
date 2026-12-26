import { CSSProperties, useRef } from "react";
import car from "@/assets/photos/car.webp";
import headshot from "@/assets/photos/headshot.webp";
import rooftop from "@/assets/photos/rooftop.webp";
import { SEO } from "@/components/SEO";
import { QUOTE } from "@/data/fun";
import { ACHIEVEMENTS, EDUCATION, LEADERSHIP, PROFILE, RESUME, SKILL_CATEGORIES, WORK } from "@/data/portfolio";
import { A, clamp, Label, Plus, Roll, useScroll } from "@/site/bits";
import { ArtName, Pixel } from "@/site/pixel";

const CARDS: { art: ArtName; bg: string }[] = [
	{ art: "code", bg: "#8fb8ff" },
	{ art: "trophy", bg: "#ffd23f" },
	{ art: "mic", bg: "#f49ac1" },
	{ art: "certificate", bg: "#c5ec6a" },
];

/** Cards that fan out from a stack as they scroll into view. */
function Fan() {
	const ref = useRef<HTMLUListElement>(null);
	useScroll(() => {
		const el = ref.current;
		if (el) el.style.setProperty("--open", String(clamp((window.innerHeight - el.getBoundingClientRect().top) / (window.innerHeight * 0.6), 0, 1)));
	});
	return (
		<ul ref={ref} aria-label="Achievements" className="fan">
			{ACHIEVEMENTS.map((a, i) => (
				<li key={a.title} style={{ "--at": i - (ACHIEVEMENTS.length - 1) / 2, "--cover": CARDS[i].bg } as CSSProperties}>
					<Pixel name={CARDS[i].art} px={7} />
					<div>
						<h3 className="font-display text-[28px] leading-[1.05]">{a.title}</h3>
						<p className="mt-2 text-sm leading-snug">{a.detail}</p>
					</div>
				</li>
			))}
		</ul>
	);
}

export default function About() {
	return (
		<>
			<SEO title="About me | Ashish Guleria" description={PROFILE.summary} />
			<section className="px-5 pt-24 md:px-7 md:pt-[118px]">
				<div className="about-hero">
					<img src={rooftop} alt="Ashish Guleria on a rooftop under an evening sky" width={900} height={900} className="photo-main" />
					<h1>
						<span>Software</span>{" "}
						<span className="font-display">engineer building</span>{" "}
						<span className="font-display italic">data pipelines</span>{" "}
						<span>and the analytics</span>{" "}
						<span className="font-display italic">on top</span>
					</h1>
					<img src={car} alt="Ashish Guleria in a car, wearing aviator sunglasses" width={515} height={644} className="photo-second" />
				</div>
			</section>

			<Fan />

			<section data-tone="blue" className="mt-24 grid gap-14 px-5 pt-10 md:mt-40 md:grid-cols-3 md:px-7">
				<figure className="self-start md:sticky md:top-28">
					<blockquote className="font-display text-[clamp(30px,3.2vw,48px)] italic leading-[1.08]">“{QUOTE}”</blockquote>
					<figcaption className="mt-8 flex items-center gap-4">
						<img src={headshot} alt="" width={56} height={56} className="size-14 object-cover object-top" />
						<span>{PROFILE.name}<span className="block font-mono text-[13px] uppercase text-[var(--mute)]">{PROFILE.location}</span></span>
					</figcaption>
				</figure>

				<div className="space-y-20 md:col-span-2 md:border-l md:border-[var(--line)] md:pl-7">
					<section>
						<Label>Work</Label>
						<h3 className="mt-7 font-display text-[40px] leading-none">{WORK.role}, {WORK.company}</h3>
						<p className="mt-3 font-mono text-[13px] uppercase text-[var(--mute)]">{WORK.period} / {WORK.location}</p>
						<div className="mt-7 space-y-5 text-lg leading-snug md:text-[21px]">{WORK.bullets.map((b) => <p key={b}>{b}</p>)}</div>
					</section>

					<section>
						<Label>What I work with</Label>
						<div className="mt-7 grid gap-x-8 gap-y-10 sm:grid-cols-2">
							{SKILL_CATEGORIES.map((c) => (
								<div key={c.category}>
									<h3 className="font-display text-[28px]">{c.category}</h3>
									<ul className="mt-3 space-y-2.5 text-lg">
										{c.skills.map((s) => <li key={s.name} className="flex items-center gap-3"><Plus />{s.name}</li>)}
									</ul>
								</div>
							))}
						</div>
					</section>

					<section>
						<Label>Education</Label>
						<h3 className="mt-7 font-display text-[40px] leading-none">{EDUCATION.degree}</h3>
						<p className="mt-3 text-lg">{EDUCATION.school}</p>
						<p className="mt-3 font-mono text-[13px] uppercase text-[var(--mute)]">{EDUCATION.period} / CGPA {EDUCATION.cgpa}</p>
						<details className="fold mt-8">
							<summary>Coursework<Plus /></summary>
							<p>{EDUCATION.coursework.join(", ")}.</p>
						</details>
					</section>

					<section>
						<Label>Beyond code</Label>
						<div className="mt-7">
							{LEADERSHIP.map((l) => (
								<details key={l.title} className="fold">
									<summary>{l.title}<Plus /></summary>
									<p>{l.detail}</p>
								</details>
							))}
						</div>
						<A href={RESUME.view} className="mt-12 inline-flex items-baseline gap-2 font-display text-[32px] italic"><span aria-hidden>↗</span><Roll>Read my resume</Roll></A>
					</section>
				</div>
			</section>
		</>
	);
}
