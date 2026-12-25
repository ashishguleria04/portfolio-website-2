import { motion, useAnimationControls } from "framer-motion";
import { FileText } from "lucide-react";
import { useState } from "react";
import { TRASH } from "@/data/fun";
import { cn } from "@/lib/utils";
import { beep, fun } from "../fun";
import { Btn } from "./parts";

export function Trash() {
	const [selected, setSelected] = useState<number>();
	const [refusals, setRefusals] = useState(0);
	const shake = useAnimationControls();
	const refuse = () => {
		beep(110, 260);
		setRefusals(refusals + 1);
		shake.start({ x: [0, -14, 14, -9, 9, 0], transition: { duration: 0.4 } });
	};
	return (
		<motion.div animate={shake} className="flex h-full flex-col">
			<div className="flex items-center gap-3 rule-b px-4 py-2.5">
				<p className="mr-auto text-base italic">{[`${TRASH.length} drafts, all of them important`, "No.", "These are memories.", "Stop that."][Math.min(refusals, 3)]}</p>
				<Btn onClick={refuse}>Empty Trash</Btn>
			</div>
			<div className="flex min-h-0 flex-1 max-md:flex-col">
				<ul className="flex-1 overflow-y-auto p-2">
					{TRASH.map((f, i) => (
						<li key={f.name}>
							<button type="button" aria-pressed={i === selected} onClick={() => { setSelected(i); fun.find("trash"); }} className={cn("flex w-full items-center gap-2.5 px-2.5 py-1.5 text-left font-mono text-[15px] max-md:py-2.5", i === selected ? "tint bg-primary text-primary-foreground" : "hover:bg-secondary")}>
								<FileText aria-hidden className="size-4 shrink-0" /> {f.name}
							</button>
						</li>
					))}
				</ul>
				<p aria-live="polite" className="shrink-0 whitespace-pre-wrap border-ink/40 p-5 font-hand text-[23px] leading-snug max-md:min-h-28 max-md:border-t md:w-64 md:border-l">
					{selected === undefined ? "Pick a file. Don't judge me." : TRASH[selected].body}
				</p>
			</div>
		</motion.div>
	);
}
