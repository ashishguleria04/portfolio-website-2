import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { EMAIL, OFFERS, SAMPLES } from "@/data/portfolio";
import { A, GridHero } from "@/site/bits";
import { ArtName, Pixel } from "@/site/pixel";

const TOPICS: { topic: string; title: string; art: ArtName; samples: boolean }[] = [
	...OFFERS,
	{ topic: "hi", title: "Just saying hi", art: "heart", samples: false },
];

export default function Contact() {
	const [params] = useSearchParams();
	const [topic, setTopic] = useState(TOPICS.find((t) => t.topic === params.get("topic")) ?? TOPICS[0]);
	const [name, setName] = useState("");
	const [message, setMessage] = useState("");
	const [copied, setCopied] = useState(false);

	const send = (e: FormEvent) => {
		e.preventDefault();
		const subject = name ? `${topic.title}, from ${name}` : topic.title;
		window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
	};
	const copy = async () => {
		await navigator.clipboard.writeText(EMAIL);
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	};

	return (
		<>
			<SEO title="Contact | Ashish Guleria" description="Get in touch with Ashish Guleria." />
			<GridHero title="C_on_tact"><p>Share the details below, or <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">email me</a> directly.</p></GridHero>
			<form onSubmit={send} className="px-5 pt-24 md:px-7 md:pt-32">
				<fieldset>
					<legend className="font-display text-[clamp(40px,5vw,72px)] leading-none tracking-[-0.02em]">What's it about?</legend>
					<div className="mt-10 grid gap-0.5 sm:grid-cols-2 lg:grid-cols-4">
						{TOPICS.map((t) => (
							<label key={t.topic} className="topic">
								<input type="radio" name="topic" value={t.topic} checked={topic.topic === t.topic} onChange={() => setTopic(t)} className="sr-only" />
								<Pixel name={t.art} px={4} />
								<span className="text-2xl leading-tight">{t.title}</span>
							</label>
						))}
					</div>
					{topic.samples && <p className="mt-6 text-lg">Want to see samples first? They're on Instagram at <A href={SAMPLES.href} className="underline underline-offset-4">{SAMPLES.handle}</A>.</p>}
				</fieldset>
				<div className="mt-16 grid gap-10 md:grid-cols-3">
					<label className="field">Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
					<label className="field md:col-span-2">Message<textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
				</div>
				<div className="mt-10 flex flex-wrap items-center gap-3">
					<button type="submit" className="btn">Open in mail app</button>
					<button type="button" onClick={copy} className="btn btn-quiet"><span aria-live="polite">{copied ? "Copied" : "Copy email address"}</span></button>
				</div>
			</form>
		</>
	);
}
