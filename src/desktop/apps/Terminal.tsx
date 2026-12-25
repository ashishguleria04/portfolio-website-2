import { useTheme } from "next-themes";
import { FormEvent, KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, EDUCATION, EMAIL, LEADERSHIP, PROFILE, PROJECTS, SKILL_CATEGORIES, SOCIALS, WORK } from "@/data/portfolio";
import { APP_IDS, AppId, useWindowActions } from "../windows";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const list = (items: { title: string; detail: string }[]) => items.map((i) => `• ${i.title}\n  ${i.detail}`).join("\n");

const FILES: Record<string, string> = {
	"about.txt": PROFILE.summary,
	"experience.md": `${WORK.role}, ${WORK.company}\n${WORK.period}, ${WORK.location}\n\n${WORK.bullets.map((b) => `• ${b}`).join("\n")}`,
	"education.md": `${EDUCATION.school}\n${EDUCATION.degree}, CGPA ${EDUCATION.cgpa}\n${EDUCATION.period}, ${EDUCATION.location}`,
	"skills.txt": SKILL_CATEGORIES.map((c) => `${c.category}: ${c.skills.map((s) => s.name).join(", ")}`).join("\n"),
	"achievements.md": list(ACHIEVEMENTS),
	"leadership.md": list(LEADERSHIP),
	"contact.txt": [`Email: ${EMAIL}`, ...SOCIALS.map((s) => `${s.label}: ${s.href}`)].join("\n"),
};

const HELP = `ls                list files and projects
cat <file>        read a file, e.g. cat experience.md
open <name>       open an app or project, e.g. open mocksocial
whoami            the short version
theme             toggle light and dark
clear             clear the screen

Tab completes. Up arrow recalls the last command.`;

const COMMANDS = ["help", "ls", "cat", "open", "whoami", "theme", "clear"];
const PROMPT = "ashish@portfolio ~ %";

export function Terminal() {
	const { open } = useWindowActions();
	const { resolvedTheme, setTheme } = useTheme();
	const [lines, setLines] = useState<ReactNode[]>([`Type "help" to see what this shell can do.`]);
	const [input, setInput] = useState("");
	const [history, setHistory] = useState<string[]>([]);
	const [cursor, setCursor] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const endRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);
	useEffect(() => {
		// Braces matter: newer Chrome returns a Promise here, which React would call as a cleanup.
		endRef.current?.scrollIntoView({ block: "end" });
	}, [lines]);

	const run = (raw: string): string => {
		const [cmd, ...rest] = raw.split(/\s+/);
		const arg = rest.join(" ");
		switch (cmd.toLowerCase()) {
			case "help":
				return HELP;
			case "ls":
				return `${Object.keys(FILES).join("  ")}\n\nprojects/\n${PROJECTS.map((p) => `  ${slug(p.name)}`).join("\n")}`;
			case "cat":
				if (!arg) return "cat: which file? Try: cat about.txt";
				return FILES[arg] ?? `cat: ${arg}: no such file. Run ls to see what's here.`;
			case "open": {
				const name = slug(arg);
				if (!name) return "open: what? Try: open projects";
				if (APP_IDS.includes(name as AppId)) {
					open(name as AppId);
					return `Opening ${name}`;
				}
				const project = PROJECTS.find((p) => slug(p.name) === name) ?? PROJECTS.find((p) => slug(p.name).startsWith(name));
				if (!project) return `open: ${arg}: not found. Run ls to see what's here.`;
				open("projects", project.name);
				return `Opening ${project.name}`;
			}
			case "whoami":
				return `${PROFILE.name}, ${PROFILE.role} at ${PROFILE.company}, ${PROFILE.location}`;
			case "theme": {
				const next = resolvedTheme === "dark" ? "light" : "dark";
				setTheme(next);
				return `Switched to ${next} mode`;
			}
			default:
				return `zsh: command not found: ${cmd}. Type "help" for the list.`;
		}
	};

	const submit = (e: FormEvent) => {
		e.preventDefault();
		const raw = input.trim();
		setInput("");
		if (!raw) return;
		const next = [...history, raw];
		setHistory(next);
		setCursor(next.length);
		if (raw === "clear") return setLines([]);
		const output = run(raw);
		setLines((l) => [...l, <><span className="text-[#7ee2a8]">{PROMPT}</span> {raw}</>, output]);
	};

	const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "ArrowUp" || e.key === "ArrowDown") {
			e.preventDefault();
			const i = Math.min(Math.max(cursor + (e.key === "ArrowUp" ? -1 : 1), 0), history.length);
			setCursor(i);
			setInput(history[i] ?? "");
		} else if (e.key === "Tab" && input) {
			const parts = input.split(" ");
			const last = parts.pop()!.toLowerCase();
			const pool = !parts.length ? COMMANDS : parts[0] === "cat" ? Object.keys(FILES) : [...APP_IDS, ...PROJECTS.map((p) => slug(p.name))];
			const hit = last && pool.find((o) => o.startsWith(last) && o !== last);
			// Only capture Tab when it completes something, so keyboard users can still leave.
			if (hit) {
				e.preventDefault();
				setInput([...parts, hit].join(" "));
			}
		}
	};

	return (
		<div onClick={() => !window.getSelection()?.toString() && inputRef.current?.focus()} className="h-full overflow-y-auto bg-[#16181d] p-3.5 font-mono text-[13px] leading-relaxed text-[#e4e7ec]">
			<div aria-live="polite">
				{lines.map((l, i) => <div key={i} className="whitespace-pre-wrap break-words">{l}</div>)}
			</div>
			<form onSubmit={submit} className="flex gap-2">
				<label htmlFor="terminal-input" className="shrink-0 text-[#7ee2a8]">{PROMPT}</label>
				<input id="terminal-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent caret-[#7ee2a8] outline-none focus-visible:ring-0 max-md:text-base" />
			</form>
			<div ref={endRef} />
		</div>
	);
}
