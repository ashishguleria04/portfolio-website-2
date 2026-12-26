import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { OFFERS, SAMPLES } from "@/data/portfolio";
import { A, Label } from "./bits";
import { ArtName, Pixel } from "./pixel";

const SCENES: { art: ArtName; bg: string; line: string }[] = [
	{ art: "bulb", bg: "#ffd23f", line: "You had an idea" },
	{ art: "code", bg: "#8fb8ff", line: "You built it" },
	{ art: "rocket", bg: "#ff9f6b", line: "Now show people" },
];

/** A three-scene pixel story, laid out like a phone reel. Links to the real videos. */
const Reel = () => (
	<A href={SAMPLES.href} aria-label={`See sample videos on Instagram, ${SAMPLES.handle}`} className="reel">
		{SCENES.map((s, i) => (
			<span key={s.art} aria-hidden className="reel-scene" style={{ "--i": i, "--cover": s.bg } as CSSProperties}>
				<Pixel name={s.art} tile="#ff4d2e" />
				<span className="font-display text-[clamp(34px,3.4vw,50px)] italic leading-none">{s.line}</span>
			</span>
		))}
		<span aria-hidden className="reel-bars">{SCENES.map((s, i) => <i key={s.art} style={{ "--i": i } as CSSProperties} />)}</span>
		<span aria-hidden className="reel-handle">{SAMPLES.handle} ↗</span>
	</A>
);

export const WorkWithMe = () => (
	<section id="hire" className="px-5 pt-32 md:px-7 md:pt-48">
		<Label as="p">Work with me</Label>
		<h2 className="mt-8 max-w-[13ch] font-display text-[clamp(52px,8.6vw,140px)] leading-[0.95] tracking-[-0.03em]">I build things and <em>animate</em> them too</h2>
		<div className="mt-14 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-x-7">
			<Reel />
			<ul className="md:col-span-2">
				{OFFERS.map((o) => (
					<li key={o.topic} className="offer">
						<Pixel name={o.art} px={4} />
						<div>
							<h3 className="font-display text-[clamp(32px,3.6vw,54px)] leading-none">{o.title}</h3>
							<p className="mt-4 max-w-[46ch] text-lg leading-snug">{o.desc}</p>
							<p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px]">
								<Link to={`/contact?topic=${o.topic}`} aria-label={`Ping me about ${o.title.toLowerCase()}`} className="btn h-10 px-5">Ping me</Link>
								{o.samples && <A href={SAMPLES.href} className="py-2 underline underline-offset-4">Samples on {SAMPLES.handle}</A>}
							</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	</section>
);
