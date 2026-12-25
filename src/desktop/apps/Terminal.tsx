import { useTheme } from "next-themes";
import { FormEvent, KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import { FACTS, HANDLES, JOKES } from "@/data/fun";
import { ACHIEVEMENTS, EDUCATION, EMAIL, LEADERSHIP, PROFILE, PROJECTS, SKILL_CATEGORIES, SOCIALS, WORK } from "@/data/portfolio";
import { fun, SECRETS, SecretId, useFun } from "../fun";
import { APP_IDS, APPS, useWindowActions } from "../windows";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const list = (items: { title: string; detail: string }[]) => items.map((i) => `• ${i.title}\n  ${i.detail}`).join("\n");

const FILES: Record<string, string> = {
	"about.txt": PROFILE.summary,
	"experience.md": `${WORK.role}, ${WORK.company}\n${WORK.period}, ${WORK.location}\n\n${WORK.bullets.map((b) => `• ${b}`).join("\n")}`,
	"education.md": `${EDUCATION.school}\n${EDUCATION.degree}, CGPA ${EDUCATION.cgpa}\n${EDUCATION.period}, ${EDUCATION.location}`,
	"skills.txt": SKILL_CATEGORIES.map((c) => `${c.category}: ${c.skills.map((s) => s.name).join(", ")}`).join("\n"),
	"achievements.md": list(ACHIEVEMENTS),
	"leadership.md": list(LEADERSHIP),
	"off-duty.txt": `Public speaking and content creation.\n${HANDLES.map((h) => `${h.handle}\n  ${h.href}`).join("\n")}`,
	"contact.txt": [`Email: ${EMAIL}`, ...SOCIALS.map((s) => `${s.label}: ${s.href}`)].join("\n"),
};

const HELP = `ls                list files and projects
cat <file>        read a file, e.g. cat experience.md
open <name>       open an app or project, e.g. open mocksocial
whoami            the short version
theme             toggle light and dark
joke, fact        you asked for it
party             flip-book mode
secrets           see what you have found
vim               do not type this
clear             clear the screen

Tab completes. Up arrow recalls the last command.`;

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

// Commands nobody should type, and everybody does.
const SILLY: Record<string, string> = {
	coffee: "418 I'm a teapot. Try the kitchen.",
	exit: "There is no exit. There is only Dock.",
	hello: "Hello, World! Sorry. Force of habit.",
	hi: "Hey! Type joke. You'll regret it.",
	make: "make: *** No rule to make target 'sandwich'. Did you try sudo?",
	git: "git blame: it was me. It is always me.",
	ping: "pong. 64 bytes from Null: she knocked the packet off the table.",
	rm: "This is a pencil. Use the eraser.",
	npm: "added 1,847 packages to print one line of text",
	python: "Open the Arcade. You'll see.",
	emacs: "This is a vim household. Nobody here can leave.",
	pets: "Pointer (dog) and Null (cat). Do not put them together.",
	draw: "Close me first. The desk is the canvas.",
};

const COMMANDS = ["help", "ls", "cat", "open", "whoami", "theme", "joke", "fact", "party", "secrets", "vim", "sudo", "clear"];
const PROMPT = "ashish@portfolio ~ %";

export function Terminal() {
	const { open } = useWindowActions();
	const { resolvedTheme, setTheme } = useTheme();
	const [lines, setLines] = useState<ReactNode[]>([`Welcome to ashOS. Type "help". Or "joke", if you are brave.`]);
	const [input, setInput] = useState("");
	const [history, setHistory] = useState<string[]>([]);
	const [cursor, setCursor] = useState(0);
	const [vim, setVim] = useState(false);
	const { found } = useFun();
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
			case "joke":
				return pick(JOKES);
			case "fact":
				return pick(FACTS);
			case "party":
				fun.party();
				return "Hold still. Redrawing everything eight times a second.";
			case "secrets":
				return (Object.keys(SECRETS) as SecretId[]).map((id) => (found.includes(id) ? `[x] ${SECRETS[id].name}` : `[ ] ${SECRETS[id].hint}`)).join("\n");
			case "vim":
			case "vi":
				setVim(true);
				return "~\n~\n~  VIM - Vi IMproved\n~  You live here now.\n~";
			case "sudo":
				if (!arg) return "usage: sudo hire ashish";
				fun.find("sudo");
				return /hire/i.test(arg) ? `[sudo] password for recruiter: ********\nAccess granted. Send the offer to ${EMAIL}` : `Okay, root. I ran "${arg}" and told nobody.`;
			case "cat":
				if (!arg) return "cat: which file? Try: cat about.txt";
				return FILES[arg] ?? `cat: ${arg}: no such file. Run ls to see what's here.`;
			case "open": {
				const name = slug(arg);
				if (!name) return "open: what? Try: open projects";
				const app = APP_IDS.find((id) => id === name || slug(APPS[id].title) === name);
				if (app) {
					open(app);
					return `Opening ${APPS[app].title}`;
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
				if (SILLY[cmd.toLowerCase()]) return SILLY[cmd.toLowerCase()];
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
		if (raw === "clear" && !vim) return setLines([]);
		let output: string;
		if (!vim) output = run(raw);
		else if (/^:(q|wq|x)!?$/.test(raw)) {
			setVim(false);
			fun.find("vim");
			output = "You got out. Tell the others.";
		} else output = pick(["-- INSERT --", "E37: No write since last change (add ! to panic)", "You typed that into the file. It's part of the file now.", "Hint: colon, q, bravery."]);
		setLines((l) => [...l, <><span className="text-link">{vim ? "~" : PROMPT}</span> {raw}</>, output]);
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
		<div onClick={() => !window.getSelection()?.toString() && inputRef.current?.focus()} className="h-full overflow-y-auto ruled py-[7px] pl-14 pr-4 font-mono text-[15.5px] leading-[26px]">
			<div aria-live="polite">
				{lines.map((l, i) => <div key={i} className="whitespace-pre-wrap break-words">{l}</div>)}
			</div>
			<form onSubmit={submit} className="flex gap-2">
				<label htmlFor="terminal-input" className="shrink-0 text-link">{vim ? "~" : PROMPT}</label>
				<input id="terminal-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent caret-link outline-none focus-visible:ring-0 max-md:text-base" />
			</form>
			<div ref={endRef} />
		</div>
	);
}
