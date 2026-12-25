import { Check, Copy, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { EMAIL, SOCIALS } from "@/data/portfolio";
import { Btn } from "./parts";

export function Contact() {
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [copied, setCopied] = useState(false);

	const send = (e: FormEvent) => {
		e.preventDefault();
		window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
	};
	const copy = async () => {
		await navigator.clipboard.writeText(EMAIL);
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	};
	const row = "flex items-center gap-3 border-b border-ink/40 px-6 py-2.5 text-base";

	return (
		<form onSubmit={send} className="flex h-full flex-col">
			<div className={row}>
				<span className="text-muted-foreground">To</span>
				<span className="min-w-0 truncate">{EMAIL}</span>
				<Btn onClick={copy} className="ml-auto shrink-0">
					{copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
					{copied ? "Copied" : "Copy"}
				</Btn>
			</div>
			<label className={row}>
				<span className="text-muted-foreground">Subject</span>
				<input value={subject} onChange={(e) => setSubject(e.target.value)} className="h-8 min-w-0 flex-1 rounded bg-transparent px-1 max-md:text-base" />
			</label>
			<textarea aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Hi Ashish," className="min-h-0 flex-1 resize-none bg-transparent ruled px-14 py-0 font-hand text-[24px] leading-[26px] placeholder:text-muted-foreground focus-visible:ring-inset" />
			<footer className="flex shrink-0 flex-wrap items-center gap-1 border-t border-ink/40 px-3 py-3">
				{SOCIALS.map((s) => (
					<a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="flex size-9 items-center justify-center text-muted-foreground hover:bg-sidebar-accent hover:text-foreground">
						<s.icon aria-hidden className="size-[18px]" />
					</a>
				))}
				<button type="submit" className="ml-auto inline-flex h-9 items-center gap-2 frame-sm tint bg-primary px-4 text-[15px] font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
					<Send aria-hidden className="size-3.5" /> Open in mail app
				</button>
			</footer>
		</form>
	);
}
