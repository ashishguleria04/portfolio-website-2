import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ComponentType, CSSProperties, memo, ReactNode, useEffect, useRef, useState } from "react";
import { JOKES } from "@/data/fun";
import { DSA, PROFILE, PROJECTS, WORK } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { AppIcon, FolderIcon } from "./AppIcon";
import { About } from "./apps/About";
import { Arcade } from "./apps/Arcade";
import { Browser } from "./apps/Browser";
import { Contact } from "./apps/Contact";
import { Experience } from "./apps/Experience";
import { Mic } from "./apps/Mic";
import { Figure } from "./apps/parts";
import { Projects } from "./apps/Projects";
import { Resume } from "./apps/Resume";
import { Skills } from "./apps/Skills";
import { Terminal } from "./apps/Terminal";
import { Trash } from "./apps/Trash";
import { Dock } from "./Dock";
import { drawingUrl } from "./drawings";
import { beep, CrashScreen, fun, SECRET_COUNT, Shavings, useFun } from "./fun";
import { MenuBar } from "./MenuBar";
import { Pets } from "./Pets";
import { Spotlight } from "./Spotlight";
import { Doodles, Eraser, PencilFilters, Wallpaper } from "./Wallpaper";
import { DOCK_H, MENU_H, Window } from "./Window";
import { AppId, APPS, useActiveApp, useWindowActions, useWindows, WindowsProvider } from "./windows";

export interface AppProps {
	target?: string;
	rev: number;
}

const CONTENT: Record<AppId, ComponentType<AppProps>> = {
	about: memo(About),
	experience: memo(Experience),
	projects: memo(Projects),
	skills: memo(Skills),
	resume: memo(Resume),
	terminal: memo(Terminal),
	contact: memo(Contact),
	browser: memo(Browser),
	mic: memo(Mic),
	arcade: memo(Arcade),
	trash: memo(Trash),
};

const FEATURED = PROJECTS.filter((p) => p.featured);

function Widget({ label, onClick, className, children }: { label: string; onClick: () => void; className?: string; children: ReactNode }) {
	return (
		<motion.button
			type="button"
			aria-label={label}
			onClick={onClick}
			whileHover={{ y: -4, rotate: 0 }}
			whileTap={{ scale: 0.98 }}
			transition={{ type: "spring", stiffness: 300, damping: 20 }}
			className={cn("sheet block w-full px-4 py-3 text-left", className)}
		>
			{children}
		</motion.button>
	);
}

function JokeNote() {
	const [i, setI] = useState(() => Math.floor(Math.random() * JOKES.length));
	return (
		<Widget label="Tell me another joke" onClick={() => { beep(180 + Math.random() * 500, 160); setI((v) => (v + 1) % JOKES.length); }} className="rotate-1">
			<motion.span key={i} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 -5% 0 0)" }} transition={{ duration: 0.7, ease: "linear" }} className="block min-h-[4.6rem] font-hand text-[22px] leading-[1.15]">
				{JOKES[i]}
			</motion.span>
			<span className="mt-1 block text-[15px] italic text-link underline decoration-1 underline-offset-4">Another one, I dare you</span>
		</Widget>
	);
}

function Widgets() {
	const { open } = useWindowActions();
	return (
		<>
			<Widget label="Open work experience" onClick={() => open("experience", "Work")} className="-rotate-[0.6deg]">
				<span className="block text-[15px] italic text-muted-foreground">Now, since July 2026</span>
				<span className="block font-display text-[23px] font-medium leading-tight">{WORK.role}</span>
				<span className="block text-[15px]">{WORK.company}, {WORK.location}</span>
				<span className="mt-2.5 block space-y-0.5 border-t border-ink/50 pt-2">
					{WORK.metrics.map((m) => (
						<span key={m.label} className="flex items-baseline justify-between gap-3 text-[14.5px]">
							{m.label}
							<span className="font-display text-[19px] tabular-nums"><Figure value={m.value} /></span>
						</span>
					))}
				</span>
			</Widget>
			<JokeNote />
			<Widget label="Open achievements" onClick={() => open("experience", "Achievements")} className="-rotate-1">
				<span className="flex items-center justify-between gap-4">
					<span className="grand font-display text-[46px] italic leading-none">{DSA.rating}</span>
					<span className="text-[14.5px] leading-snug">LeetCode rating. {DSA.solved} problems solved, best contest rank {DSA.bestRank}.</span>
				</span>
			</Widget>
		</>
	);
}

function DesktopIcon({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
	return (
		<motion.button type="button" onClick={onClick} whileHover={{ y: -3, rotate: -2 }} whileTap={{ scale: 0.92 }} className="flex w-[92px] flex-col items-center gap-0.5 p-1">
			<span className="flex size-[56px] items-center justify-center">{children}</span>
			<span className="halo whitespace-nowrap text-center text-[14px] font-medium leading-tight">{label}</span>
		</motion.button>
	);
}

const NAME = ["Ashish", "Guleria"];
const TITLES = ["public speaker", "content creator", "award-winning talker", "keeper of a cat named Null", "chronic doodler"];
const FLOURISH = "M6 26C90 8 190 6 268 20S430 40 520 18c34-8 40-20 22-20s-30 22 6 28 62-2 84-10";

/** The name is sketched in by the pencil, which then signs off with a flourish and lies down. */
function Hero() {
	const { open } = useWindowActions();
	const reduced = useReducedMotion();
	const [title, setTitle] = useState(0);
	const box = useRef<HTMLDivElement>(null);
	const pencil = useRef<HTMLImageElement>(null);
	const path = useRef<SVGPathElement>(null);
	const words = useRef<(HTMLSpanElement | null)[]>([]);

	useEffect(() => {
		const t = setInterval(() => setTitle((v) => (v + 1) % TITLES.length), 3400);
		return () => clearInterval(t);
	}, []);

	useEffect(() => {
		const line = path.current!;
		const total = line.getTotalLength();
		line.style.strokeDasharray = `${total}`;
		const at = (el: Element, x: number, y: number) => {
			const [a, b] = [el.getBoundingClientRect(), box.current!.getBoundingClientRect()];
			pencil.current!.style.transform = `translate(${a.x - b.x + a.width * x}px, ${a.y - b.y + a.height * y}px) rotate(-52deg)`;
		};
		const frame = (t: number) => {
			words.current.forEach((el, i) => {
				const u = Math.min(Math.max((t - i * 0.4) / 0.4, 0), 1);
				el!.style.clipPath = u === 1 ? "none" : `inset(-20% ${100 - u * 104}% -20% -10%)`;
				if (u > 0 && u < 1) at(el!, u * 1.02, 0.5 + 0.34 * Math.sin(u * 62));
			});
			const u = Math.max((t - 0.8) / 0.2, 0);
			line.style.strokeDashoffset = `${total * (1 - u)}`;
			if (u > 0) {
				const p = line.getPointAtLength(total * u);
				at(line.ownerSVGElement!, p.x / 640, p.y / 44);
			}
		};
		frame(reduced ? 1 : 0);
		pencil.current!.style.opacity = "1";
		const rest = () => frame(1);
		window.addEventListener("resize", rest);
		if (reduced) return () => window.removeEventListener("resize", rest);
		let controls: ReturnType<typeof animate> | undefined;
		let gone = false;
		// Wait for the typeface, but not forever.
		Promise.race([document.fonts.load('italic 500 120px "Bodoni Moda"'), new Promise((r) => setTimeout(r, 1500))]).then(() => {
			if (!gone) controls = animate(0, 1, { duration: 3.4, ease: "linear", onUpdate: frame });
		});
		return () => {
			gone = true;
			controls?.stop();
			window.removeEventListener("resize", rest);
		};
	}, [reduced]);

	const button = "sheet px-5 py-2 text-[17px] max-md:px-4 max-md:text-base font-medium transition-transform duration-200 [--d:6px] hover:-translate-y-1 active:translate-y-0.5";
	return (
		<section className="pointer-events-none flex flex-col items-center text-center [&_button]:pointer-events-auto">
			<div ref={box} className="relative">
				<h1 aria-label={`${PROFILE.name}, ${PROFILE.role}`} className="grand select-none font-display text-[clamp(84px,25vw,130px)] font-medium italic leading-[0.94] md:text-[clamp(96px,min(14vw,26vh),236px)]">
					{NAME.map((word, w) => (
						<span key={word} ref={(el) => { words.current[w] = el; }} aria-hidden className={cn("relative block w-max", w ? "ml-auto" : "mr-auto")}>
							{/* Filtered once on its own layer; the reveal only clips the result. */}
							<span className="lettering block will-change-transform">
								{/* Ruled guides: ascender, x-height and baseline. */}
								{["0.13em", "0.4em", "0.8em"].map((top) => <span key={top} className="absolute -left-[0.18em] -right-[0.12em] h-px bg-[hsl(var(--blue-pencil)/0.55)]" style={{ top }} />)}
								{[...word].map((char, i) => (
									<motion.span
										key={i}
										whileHover={{ y: "-0.05em", rotate: i % 2 ? -4 : 4 }}
										whileTap={{ scaleY: 0.9 }}
										transition={{ type: "spring", stiffness: 420, damping: 12 }}
										onPointerDown={() => beep(200 + (w * 6 + i) * 70, 170)}
										className="letter pointer-events-auto relative -mx-[0.09em] inline-block origin-bottom cursor-pointer px-[0.09em]"
										style={{ "--tilt": `${i % 2 ? -48 : -60}deg` } as CSSProperties}
									>
										{char}
									</motion.span>
								))}
							</span>
						</span>
					))}
				</h1>
				<svg aria-hidden viewBox="0 0 640 44" className="mt-1 w-full overflow-visible" fill="none" stroke="hsl(var(--ink))" strokeWidth="2" strokeLinecap="round" style={{ filter: "url(#pencil)" }}>
					<path ref={path} d={FLOURISH} />
				</svg>
				<img ref={pencil} src={drawingUrl("pencil")} alt="" className="drawn absolute left-0 top-0 w-28 max-w-none opacity-0 md:w-36" style={{ transformOrigin: "1.7% 50%", marginTop: "-14px" }} />
			</div>
			<p className="halo mt-3 max-w-[92vw] text-lg md:text-[21px]">
				{PROFILE.role} at {PROFILE.company}, also{" "}
				<motion.span key={title} initial={{ clipPath: "inset(-20% 100% -20% 0)" }} animate={{ clipPath: "inset(-20% -5% -20% -2%)" }} transition={{ duration: 0.7, ease: "linear" }} className="inline-block whitespace-nowrap font-hand text-[1.35em] leading-none text-link">
					{TITLES[title]}
				</motion.span>
			</p>
			<div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-4">
				<button type="button" onClick={() => open("about")} className={cn(button, "-rotate-1")}>Who even is this?</button>
				<button type="button" onClick={() => open("projects")} className={button}>Show me the work</button>
				<button type="button" onClick={() => open("arcade")} className={cn(button, "rotate-1")}>I came to play</button>
			</div>
			<p className="halo mt-5 font-hand text-2xl max-md:hidden">psst, this desk is paper. Draw on it.</p>
		</section>
	);
}

function DoNotOpen() {
	return <DesktopIcon label="DO_NOT_OPEN" onClick={() => fun.crash(true)}><img src={drawingUrl("warning")} alt="" className="drawn size-[52px]" /></DesktopIcon>;
}

/** Phones get a home screen instead of floating widgets and folders. */
function HomeScreen() {
	const { open } = useWindowActions();
	return (
		<main className="absolute inset-x-0 space-y-7 overflow-y-auto overflow-x-hidden px-5 pb-24 pt-8" style={{ top: MENU_H, bottom: DOCK_H }}>
			<Hero />
			<div className="grid grid-cols-4 justify-items-center gap-y-3 pt-1">
				{(["about", "mic", "skills", "terminal", "browser", "trash"] as const).map((id) => (
					<DesktopIcon key={id} label={APPS[id].title} onClick={() => open(id)}><AppIcon id={id} /></DesktopIcon>
				))}
				<DoNotOpen />
			</div>
			<Widgets />
		</main>
	);
}

const KONAMI = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";

function Shell() {
	const wins = useWindows();
	const active = useActiveApp();
	const isMobile = useIsMobile();
	const { open } = useWindowActions();
	const { party, pets } = useFun();
	const [searching, setSearching] = useState(false);

	useEffect(() => {
		let typed: string[] = [];
		const onKey = (e: KeyboardEvent) => {
			typed = [...typed, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
			if (typed.join(" ") === KONAMI) {
				fun.party();
				fun.find("konami");
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSearching((v) => !v);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	useEffect(() => {
		console.log("%cOh, you're one of us.", "font: italic 30px Didot, Georgia, serif; background: #fcfbf8; color: #26272c; padding: 8px 14px");
		console.log(`There are ${SECRET_COUNT} secrets on this site. None of them are down here. Say hi anyway: ashishguleria04 on GitHub.`);
		let title = document.title;
		const onHide = () => {
			if (document.hidden) {
				title = document.title;
				document.title = "Null misses you (she won't admit it)";
			} else document.title = title;
		};
		document.addEventListener("visibilitychange", onHide);
		return () => document.removeEventListener("visibilitychange", onHide);
	}, []);

	return (
		<div className={cn("paper fixed inset-0 isolate overflow-hidden text-foreground", party && "party")}>
			<PencilFilters />
			<Wallpaper />
			<Doodles />

			<MenuBar onSearch={() => setSearching(true)} />

			{isMobile ? (
				<HomeScreen />
			) : (
				<main>
					<div className="pointer-events-none absolute left-0 right-28 top-7 flex items-center justify-center lg:left-[290px]" style={{ bottom: DOCK_H + 48 }}><Hero /></div>
					<motion.aside initial={{ opacity: 0, x: -24, rotate: -2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: 0.7, duration: 0.6 }} aria-label="Widgets" className="absolute left-7 top-14 w-[258px] space-y-7 max-lg:hidden">
						<Widgets />
					</motion.aside>
					<div className="absolute right-5 top-12 flex flex-col gap-2">
						{FEATURED.map((p) => (
							<DesktopIcon key={p.name} label={p.name} onClick={() => open("projects", p.name)}><FolderIcon project={p} className="w-full" /></DesktopIcon>
						))}
						<DoNotOpen />
						<DesktopIcon label="Resume.pdf" onClick={() => open("resume")}><span className="size-[52px]"><AppIcon id="resume" /></span></DesktopIcon>
					</div>
				</main>
			)}

			<div className="absolute inset-0 z-10 [&>*]:pointer-events-auto pointer-events-none">
				<AnimatePresence>
					{wins.map((w) => {
						const Content = CONTENT[w.id];
						return (
							<Window key={w.id} win={w} active={w.id === active}>
								<Content target={w.target} rev={w.rev} />
							</Window>
						);
					})}
				</AnimatePresence>
			</div>

			{pets && !(isMobile && active) && <Pets />}
			<Eraser />
			<Dock />
			<Spotlight open={searching} onOpenChange={setSearching} />
			<Shavings />
			<CrashScreen />
		</div>
	);
}

export function Desktop() {
	return (
		<WindowsProvider>
			<Shell />
		</WindowsProvider>
	);
}
