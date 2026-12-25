import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { ReactNode, useEffect, useState } from "react";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/components/ui/menubar";
import { BLOG_URL, EMAIL, RESUME, SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { APP_IDS, APPS, useActiveApp, useWindowActions } from "./windows";

export const openLink = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

const CLOCK = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

function Clock() {
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		const t = setInterval(() => setNow(new Date()), 5000);
		return () => clearInterval(t);
	}, []);
	return <time dateTime={now.toISOString()} className="px-2 tabular-nums">{CLOCK.format(now).replace(/, (?=\d+:)/, "  ")}</time>;
}

function Menu({ label, name, className, children }: { label: ReactNode; name?: string; className?: string; children: ReactNode }) {
	return (
		<MenubarMenu>
			<MenubarTrigger aria-label={name} className={cn("h-6 rounded px-2.5 py-0 text-[13px] font-normal focus:bg-black/10 focus:text-current data-[state=open]:bg-black/10 data-[state=open]:text-current dark:focus:bg-white/20 dark:data-[state=open]:bg-white/20", className)}>
				{label}
			</MenubarTrigger>
			<MenubarContent sideOffset={4} alignOffset={0} className="glass min-w-[13rem] rounded-lg border-black/10 p-1 text-[13px] shadow-xl dark:border-white/15 [&_[role=menuitem]]:py-1 [&_[role=menuitem]]:text-[13px]">
				{children}
			</MenubarContent>
		</MenubarMenu>
	);
}

export function MenuBar({ onSearch }: { onSearch: () => void }) {
	const active = useActiveApp();
	const { open, close, minimize, closeAll } = useWindowActions();
	const { resolvedTheme, setTheme } = useTheme();
	const dark = resolvedTheme === "dark";
	const Theme = dark ? Sun : Moon;
	const iconButton = "flex h-6 w-8 items-center justify-center rounded hover:bg-black/10 dark:hover:bg-white/20 max-md:w-10";

	return (
		<header className="glass absolute inset-x-0 top-0 z-50 flex h-7 select-none items-center justify-between px-2 text-[13px]">
			<Menubar className="h-7 space-x-0 border-0 bg-transparent p-0">
				<Menu name="Site menu" label="AG" className="font-bold tracking-tight">
					<MenubarItem onSelect={() => open("about")}>About Ashish</MenubarItem>
					<MenubarItem onSelect={() => open("resume")}>Resume</MenubarItem>
					<MenubarSeparator />
					<MenubarItem onSelect={() => setTheme(dark ? "light" : "dark")}>Switch to {dark ? "Light" : "Dark"} Mode</MenubarItem>
					<MenubarItem onSelect={() => setTheme("system")}>Match System Appearance</MenubarItem>
					<MenubarSeparator />
					<MenubarItem onSelect={closeAll}>Close All Windows</MenubarItem>
				</Menu>
				<Menu label={active ? APPS[active].title : "Desktop"} className="font-semibold">
					<MenubarItem disabled={!active} onSelect={() => minimize(active!)}>Minimize</MenubarItem>
					<MenubarItem disabled={!active} onSelect={() => close(active!)}>Close Window</MenubarItem>
				</Menu>
				<div className="hidden md:flex">
					<Menu label="Go">
						{APP_IDS.map((id) => (
							<MenubarItem key={id} onSelect={() => open(id)}>{APPS[id].title}</MenubarItem>
						))}
						<MenubarSeparator />
						<MenubarItem onSelect={onSearch}>Search <MenubarShortcut>Ctrl K</MenubarShortcut></MenubarItem>
					</Menu>
					<Menu label="Connect">
						<MenubarItem onSelect={() => open("contact")}>Write a Message</MenubarItem>
						<MenubarItem onSelect={() => navigator.clipboard.writeText(EMAIL)}>Copy Email Address</MenubarItem>
						<MenubarSeparator />
						{SOCIALS.map((s) => (
							<MenubarItem key={s.label} onSelect={() => openLink(s.href)}>{s.label}</MenubarItem>
						))}
					</Menu>
					<Menu label="Resume">
						<MenubarItem onSelect={() => open("resume")}>Open Resume</MenubarItem>
						<MenubarItem onSelect={() => openLink(RESUME.download)}>Download PDF</MenubarItem>
						<MenubarSeparator />
						<MenubarItem onSelect={() => openLink(BLOG_URL)}>Read the Blog</MenubarItem>
					</Menu>
				</div>
			</Menubar>
			<div className="flex items-center">
				<button type="button" className={iconButton} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} onClick={() => setTheme(dark ? "light" : "dark")}>
					<Theme aria-hidden className="size-[15px]" />
				</button>
				<button type="button" className={iconButton} aria-label="Search (Ctrl K)" onClick={onSearch}>
					<Search aria-hidden className="size-[15px]" />
				</button>
				<Clock />
			</div>
		</header>
	);
}
