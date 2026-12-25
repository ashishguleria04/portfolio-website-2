import { AnimatePresence, motion } from "framer-motion";
import { ComponentType, memo, ReactNode, useEffect, useState } from "react";
import avatar from "@/assets/avatar.webp";
import wallpaperDark from "@/assets/wallpaper-dark.webp";
import wallpaperLight from "@/assets/wallpaper-light.webp";
import { DSA, PROFILE, PROJECTS, WORK } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { AppIcon, FolderIcon } from "./AppIcon";
import { About } from "./apps/About";
import { Browser } from "./apps/Browser";
import { Contact } from "./apps/Contact";
import { Experience } from "./apps/Experience";
import { Projects } from "./apps/Projects";
import { Resume } from "./apps/Resume";
import { Skills } from "./apps/Skills";
import { Terminal } from "./apps/Terminal";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";
import { Spotlight } from "./Spotlight";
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
};

const FEATURED = PROJECTS.filter((p) => p.featured);

function Widget({ label, onClick, className, children }: { label: string; onClick: () => void; className?: string; children: ReactNode }) {
	return (
		<button type="button" aria-label={label} onClick={onClick} className={cn("glass w-full rounded-[20px] p-4 text-left shadow-lg transition-transform active:scale-[.98]", className)}>
			{children}
		</button>
	);
}

function Widgets() {
	const { open } = useWindowActions();
	return (
		<>
			<Widget label="Open work experience" onClick={() => open("experience", "Work")}>
				<p className="text-[13px] opacity-75">Now, since July 2026</p>
				<p className="mt-0.5 text-lg font-semibold leading-tight">{WORK.role}</p>
				<p className="text-[15px]">{WORK.company}, {WORK.location}</p>
				<dl className="mt-3 space-y-1.5 border-t border-current/15 pt-3">
					{WORK.metrics.map((m) => (
						<div key={m.label} className="flex items-baseline justify-between gap-3">
							<dt className="text-[13px] opacity-75">{m.label}</dt>
							<dd className="text-[15px] font-semibold tabular-nums">{m.value}</dd>
						</div>
					))}
				</dl>
			</Widget>
			<Widget label="Open achievements" onClick={() => open("experience", "Achievements")}>
				<p className="text-[13px] opacity-75">LeetCode rating</p>
				<p className="text-[40px] font-semibold leading-none tracking-tight tabular-nums">{DSA.rating}</p>
				<p className="mt-2 text-[13px] opacity-75">Top contest rank {DSA.bestRank}. {DSA.solved} problems solved.</p>
			</Widget>
		</>
	);
}

function DesktopIcon({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
	return (
		<button type="button" onClick={onClick} className="flex w-20 flex-col items-center gap-1.5 rounded-lg p-1.5 hover:bg-white/15 focus-visible:bg-white/15">
			<span className="flex size-14 items-center justify-center">{children}</span>
			<span className="desktop-label text-center text-xs font-medium leading-tight">{label}</span>
		</button>
	);
}

/** Phones get a home screen instead of floating widgets and folders. */
function HomeScreen() {
	const { open } = useWindowActions();
	return (
		<main className="absolute inset-x-0 space-y-3 overflow-y-auto px-4 py-4" style={{ top: MENU_H, bottom: DOCK_H }}>
			<h1 className="sr-only">{PROFILE.name}, {PROFILE.role}</h1>
			<Widget label="About Ashish" onClick={() => open("about")} className="flex items-center gap-4">
				<img src={avatar} alt="" className="size-20 rounded-full object-cover" />
				<span>
					<span className="block text-xl font-semibold">{PROFILE.name}</span>
					<span className="block text-sm opacity-80">I build data pipelines and analytics backends in Go and Python.</span>
				</span>
			</Widget>
			<Widgets />
			<div className="grid grid-cols-4 justify-items-center gap-y-3 pt-2">
				{(["skills", "terminal", "browser"] as const).map((id) => (
					<DesktopIcon key={id} label={APPS[id].title} onClick={() => open(id)}><AppIcon id={id} /></DesktopIcon>
				))}
				{FEATURED.map((p) => (
					<DesktopIcon key={p.name} label={p.name} onClick={() => open("projects", p.name)}><FolderIcon project={p} className="w-full" /></DesktopIcon>
				))}
			</div>
		</main>
	);
}

function Shell() {
	const wins = useWindows();
	const active = useActiveApp();
	const isMobile = useIsMobile();
	const { open } = useWindowActions();
	const [searching, setSearching] = useState(false);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSearching((v) => !v);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	return (
		<div className="fixed inset-0 isolate overflow-hidden bg-[#0d1638]">
			<img src={wallpaperLight} alt="" className="absolute inset-0 size-full object-cover dark:hidden" />
			<img src={wallpaperDark} alt="" className="absolute inset-0 hidden size-full object-cover dark:block" />

			<MenuBar onSearch={() => setSearching(true)} />

			{isMobile ? (
				<HomeScreen />
			) : (
				<main>
					<h1 className="sr-only">{PROFILE.name}, {PROFILE.role} at {PROFILE.company}</h1>
					<motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.45 }} aria-label="Widgets" className="absolute left-5 top-12 w-[260px] space-y-4">
						<Widgets />
					</motion.aside>
					<div className="absolute right-3 top-10 flex flex-col gap-2">
						{FEATURED.map((p) => (
							<DesktopIcon key={p.name} label={p.name} onClick={() => open("projects", p.name)}><FolderIcon project={p} className="w-full" /></DesktopIcon>
						))}
						<DesktopIcon label="Resume.pdf" onClick={() => open("resume")}><span className="size-12"><AppIcon id="resume" /></span></DesktopIcon>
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

			<Dock />
			<Spotlight open={searching} onOpenChange={setSearching} />
		</div>
	);
}

export function Desktop() {
	const [initial] = useState<AppId[]>(() => (window.innerWidth < 768 ? [] : ["about"]));
	return (
		<WindowsProvider initial={initial}>
			<Shell />
		</WindowsProvider>
	);
}
