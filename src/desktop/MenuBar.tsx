import { Moon, Pencil, Search, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "next-themes";
import { ReactNode, useEffect, useState } from "react";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/components/ui/menubar";
import { BLOG_URL, EMAIL, RESUME, SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { fun, SECRET_COUNT, SecretId, SECRETS, useFun } from "./fun";
import { APP_IDS, APPS, useActiveApp, useWindowActions } from "./windows";

export const openLink = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

const CLOCK = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

function Clock() {
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		const t = setInterval(() => setNow(new Date()), 5000);
		return () => clearInterval(t);
	}, []);
	const [date, time] = CLOCK.format(now).split(/, (?=\d+:)/);
	return <time dateTime={now.toISOString()} className="px-2 tabular-nums"><span className="max-md:hidden">{date}{"  "}</span>{time}</time>;
}

function Menu({ label, name, className, children }: { label: ReactNode; name?: string; className?: string; children: ReactNode }) {
	return (
		<MenubarMenu>
			<MenubarTrigger aria-label={name} className={cn("h-6 rounded-none px-2.5 py-0 text-[15px] font-medium focus:bg-primary focus:text-primary-foreground data-[state=open]:bg-primary data-[state=open]:text-primary-foreground", className)}>
				{label}
			</MenubarTrigger>
			<MenubarContent sideOffset={4} alignOffset={0} className="sheet min-w-[13rem] overflow-visible rounded-none p-1.5 text-[15px] shadow-none [--d:6px] [&_[role=menuitem]]:rounded-none [&_[role=menuitem]]:py-1 [&_[role=menuitem]]:text-[15px]">
				{children}
			</MenubarContent>
		</MenubarMenu>
	);
}

export function MenuBar({ onSearch }: { onSearch: () => void }) {
	const active = useActiveApp();
	const { open, close, minimize, closeAll } = useWindowActions();
	const { resolvedTheme, setTheme } = useTheme();
	const { found, muted, pets, doodles } = useFun();
	const dark = resolvedTheme === "dark";
	const Theme = dark ? Sun : Moon;
	const iconButton = "flex h-6 w-8 items-center justify-center hover:bg-primary hover:text-primary-foreground max-md:w-9";

	return (
		<header className="rule-b absolute inset-x-0 top-0 z-50 flex h-7 bg-background select-none items-center justify-between px-2 text-[15px]">
			<Menubar className="h-7 space-x-0 border-0 bg-transparent p-0">
				<Menu name="Site menu" label="AG" className="font-display text-[17px] italic">
					<MenubarItem onSelect={() => open("about")}>About Ashish</MenubarItem>
					<MenubarItem onSelect={() => open("resume")}>Resume</MenubarItem>
					<MenubarSeparator />
					<MenubarItem onSelect={() => setTheme(dark ? "light" : "dark")}>Switch to {dark ? "Light" : "Dark"} Mode</MenubarItem>
					<MenubarItem onSelect={() => setTheme("system")}>Match System Appearance</MenubarItem>
					<MenubarSeparator />
					<MenubarItem onSelect={fun.party}>Flip-book Mode</MenubarItem>
					<MenubarItem disabled={!doodles} onSelect={fun.erase}>Rub Out My Drawings</MenubarItem>
					<MenubarItem onSelect={fun.togglePets}>{pets ? "Put the Pets to Bed" : "Wake the Pets"}</MenubarItem>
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
				<Menu name={`Secrets found: ${found.length} of ${SECRET_COUNT}`} label={<span className="flex items-center gap-1"><Pencil aria-hidden strokeWidth={1.6} className="size-3.5" />{found.length}/{SECRET_COUNT}</span>}>
					<p className="px-2 pb-1 pt-1.5 font-display text-lg italic">Secrets</p>
					{(Object.keys(SECRETS) as SecretId[]).map((id) => (
						<p key={id} className={cn("max-w-[17rem] px-2 py-1 leading-snug", found.includes(id) ? "line-through opacity-60" : "")}>
							{found.includes(id) ? SECRETS[id].name : SECRETS[id].hint}
						</p>
					))}
				</Menu>
			</Menubar>
			<div className="flex items-center">
				<button type="button" className={iconButton} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} onClick={() => setTheme(dark ? "light" : "dark")}>
					<Theme aria-hidden strokeWidth={1.6} className="size-[16px]" />
				</button>
				<button type="button" className={cn(iconButton, "max-md:hidden")} aria-label={muted ? "Turn sound on" : "Mute sounds"} onClick={fun.toggleMute}>
					{muted ? <VolumeX aria-hidden strokeWidth={1.6} className="size-[16px]" /> : <Volume2 aria-hidden strokeWidth={1.6} className="size-[16px]" />}
				</button>
				<button type="button" className={iconButton} aria-label="Search (Ctrl K)" onClick={onSearch}>
					<Search aria-hidden strokeWidth={1.6} className="size-[16px]" />
				</button>
				<Clock />
			</div>
		</header>
	);
}
