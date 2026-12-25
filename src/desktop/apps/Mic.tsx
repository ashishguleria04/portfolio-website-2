import { motion } from "framer-motion";
import { ArrowUpRight, Instagram } from "lucide-react";
import { useState } from "react";
import { FACTS, HANDLES } from "@/data/fun";
import { cn } from "@/lib/utils";
import { drawingUrl } from "../drawings";
import { beep } from "../fun";
import { Btn } from "./parts";

const TALKS = [
	["2nd Place, Declamation", "October 2023. First place knows what they did."],
	["President, Mind Benders Club", "Ran the club, organized Sahityam, and coordinated workshops for 2,000+ members."],
	["Core Member, Model UN", "Helped plan and run intra-college MUN events. World peace is still pending."],
];

export function Mic() {
	const [live, setLive] = useState(false);
	const [fact, setFact] = useState(0);
	return (
		<div className="h-full overflow-y-auto">
			<section className="rule-b flex items-center gap-8 p-8 max-md:flex-col max-md:items-start max-md:gap-5 max-md:p-6">
				<div className="flex-1">
					<h3 className="grand font-display text-5xl italic leading-none md:text-[58px]">I also talk. A lot.</h3>
					<p className="mt-4 max-w-prose text-[17px] leading-relaxed">I'm into public speaking and content creation. Code is how I talk to computers. This is how I talk to everyone else.</p>
				</div>
				<button
					type="button"
					aria-pressed={live}
					aria-label={live ? "Stop talking" : "Tap the mic"}
					onClick={() => { setLive(!live); beep(live ? 140 : 320, 260); }}
					className="sheet flex h-28 w-52 shrink-0 items-center justify-center gap-2 transition-transform hover:rotate-1"
				>
					{live ? (
						[0.9, 0.5, 0.75, 0.35, 1, 0.6, 0.8, 0.45].map((h, i) => (
							<span key={i} className="wave-bar hatch w-3 border border-ink" style={{ height: `${h * 72}px`, animationDelay: `${-i * 0.23}s` }} />
						))
					) : (
						<>
							<img src={drawingUrl("mic")} alt="" className="drawn w-14" />
							<span className="w-24 text-left font-hand text-[23px] leading-none">Is this thing on?</span>
						</>
					)}
				</button>
			</section>
			<div className="grid gap-x-10 gap-y-8 p-8 max-md:p-6 md:grid-cols-2">
				<section>
					<h4 className="font-display text-2xl italic">On stage</h4>
					<ul className="mt-1 divide-y divide-ink/40">
						{TALKS.map(([t, d]) => (
							<li key={t} className="py-3">
								<p className="text-[17px] font-medium">{t}</p>
								<p className="text-[15px] leading-snug text-muted-foreground">{d}</p>
							</li>
						))}
					</ul>
				</section>
				<section>
					<h4 className="font-display text-2xl italic">On Instagram</h4>
					<ul className="mt-4 space-y-6">
						{HANDLES.map((h, i) => (
							<li key={h.handle}>
								<a href={h.href} target="_blank" rel="noopener noreferrer" className={cn("sheet flex items-center gap-3 p-3.5 transition-transform [--d:6px] hover:-translate-y-1", i ? "rotate-[0.7deg]" : "-rotate-[0.7deg]")}>
									<Instagram aria-hidden strokeWidth={1.4} className="size-7 shrink-0" />
									<span className="min-w-0 flex-1">
										<span className="block break-all text-[17px] font-medium leading-tight">{h.handle}</span>
										<span className="font-hand text-[19px] leading-tight">{h.note}</span>
									</span>
									<ArrowUpRight aria-hidden strokeWidth={1.4} className="size-5 shrink-0" />
								</a>
							</li>
						))}
					</ul>
				</section>
				<section className="border-t border-ink/40 pt-6 md:col-span-2">
					<h4 className="font-display text-2xl italic">Fun fact {fact + 1} of {FACTS.length}</h4>
					<motion.p key={fact} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 -2% 0 0)" }} transition={{ duration: 0.8, ease: "linear" }} className="my-2 min-h-[4rem] font-hand text-[26px] leading-tight">
						{FACTS[fact]}
					</motion.p>
					<Btn variant="primary" onClick={() => { beep(400 + fact * 40, 200); setFact((fact + 1) % FACTS.length); }}>Tell me more</Btn>
				</section>
			</div>
		</div>
	);
}
