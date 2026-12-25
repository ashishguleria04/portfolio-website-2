import { motion } from "framer-motion";
import { useState } from "react";
import portrait from "@/assets/portrait.webp";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import { beep, fun } from "../fun";
import { useWindowActions } from "../windows";
import { Btn } from "./parts";

const SPECS = [
	["Works on", "Ingestion pipelines, backend data systems, analytics"],
	["Languages", "Go, Python, TypeScript, C++, and too much English"],
	["Off duty", "Public speaking and content creation"],
	["Degree", `${EDUCATION.degree}, ${EDUCATION.period}`],
	["Based in", PROFILE.location],
];

// What visitors get to add to the portrait, in the order they add it.
const GRAFFITI = [
	"M120 236c30-14 70-10 88 4 8 34-10 60-44 60-30 0-48-26-44-64zm126 0c34-12 78-8 98 6 4 36-16 62-52 62-32 0-52-28-46-68zm-38 12c12-10 26-10 38 0m98-2c26 0 60-6 88-16",
	"M212 348c-30-18-60 0-82 14-22 12-44 4-40-18 2-14 20-14 20 0m102 4c30-20 64-4 92 8 26 10 48-2 42-24-4-14-22-12-20 2",
	"M106 92L88 -34l70 58L206-58l58 74 70-66 2 128c-74-34-160-34-230 14zM88-34l-6-10m124-14v-14m128 28l8-10",
	"M196 396c-4 34 0 62 10 86m14-88c0 36 0 66 2 96m16-98c4 30 4 58-4 84m-60-62c10 8 24 12 40 10",
];
const NOTES = ["You may improve this", "Glasses. Distinguished.", "Now I look French", "Your Majesty", "A goatee? Really?"];

export function About() {
	const { open } = useWindowActions();
	const [added, setAdded] = useState(0);
	const scribble = () => {
		beep(300 + added * 90, 420);
		const next = added === GRAFFITI.length ? 0 : added + 1;
		setAdded(next);
		if (next === GRAFFITI.length) fun.find("photo");
	};
	return (
		<div className="flex h-full gap-9 overflow-y-auto p-8 max-md:flex-col max-md:gap-6 max-md:p-6">
			<button type="button" onClick={scribble} aria-label={added === GRAFFITI.length ? "Rub out the graffiti" : "Draw on the portrait"} className="pencil-cursor my-auto shrink-0 self-center max-md:my-0">
				<span className="sheet relative block size-[232px] rotate-[-1.5deg] bg-[#fcfbf8] max-md:size-48">
					<img src={portrait} alt="Pencil portrait of Ashish Guleria" className="size-full object-cover" />
					<svg aria-hidden viewBox="0 0 560 560" fill="none" stroke="#26272c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 size-full overflow-visible" style={{ filter: "url(#pencil)" }}>
						{GRAFFITI.slice(0, added).map((d) => <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: "easeInOut" }} />)}
					</svg>
				</span>
				<span className="mt-4 block font-hand text-[21px] leading-none">{NOTES[added]}</span>
			</button>
			<div className="min-w-0 md:my-auto">
				<h3 className="grand font-display text-[42px] italic leading-none">{PROFILE.name}</h3>
				<p className="mt-2 text-lg font-medium">{PROFILE.role} at {PROFILE.company}</p>
				<p className="mt-3 text-base leading-relaxed">
					I build backend data systems and ingestion pipelines in Go and Python, and full-stack apps in TypeScript, React and Next.js. When the pipelines are green, I'm on a stage or making content, explaining things to people who made the mistake of asking.
				</p>
				<dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-[15px]">
					{SPECS.map(([k, v]) => (
						<div key={k} className="contents">
							<dt className="text-right italic">{k}</dt>
							<dd className="text-muted-foreground">{v}</dd>
						</div>
					))}
				</dl>
				<div className="mt-6 flex flex-wrap gap-3">
					<Btn variant="primary" onClick={() => open("projects")}>See projects</Btn>
					<Btn onClick={() => open("mic")}>Off duty</Btn>
					<Btn onClick={() => open("resume")}>Resume</Btn>
					<Btn onClick={() => open("contact")}>Get in touch</Btn>
				</div>
			</div>
		</div>
	);
}
