import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { EMAIL, PROFILE, RESUME, SOCIALS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { A, Mixed, Roll, useScroll } from "./bits";
import { blip, toggleSound, useSound } from "./sound";

const NAV = [
	{ label: "Home", to: "/", active: (p: string) => p === "/" },
	{ label: "Projects", to: "/#projects", active: (p: string) => p.startsWith("/projects") },
	{ label: "About me", to: "/about", active: (p: string) => p === "/about" },
	{ label: "Collection", to: "/collection", active: (p: string) => p === "/collection" },
	{ label: "Contact me", to: "/contact", active: (p: string) => p === "/contact" },
];
const TONES: Record<string, string> = { "/collection": "red", "/contact": "blue" };

const social = (label: string) => SOCIALS.find((s) => s.label === label)!.href;
const FOOTER = [
	{ label: "Email", href: `mailto:${EMAIL}` },
	{ label: "LinkedIn", href: social("LinkedIn") },
	{ label: "GitHub", href: social("GitHub") },
	{ label: "Instagram", href: social("Instagram @explainedbyashish") },
	{ label: "Resume", href: RESUME.view },
];

function NavLinks({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
	const { pathname } = useLocation();
	return (
		<ul className={className}>
			{NAV.map((n, i) => {
				const active = n.active(pathname);
				return (
					<li key={n.to}>
						<Link to={n.to} onClick={onNavigate} aria-current={active ? "page" : undefined} className={cn("nav-link", active && "is-active")}>
							<span aria-hidden className="font-mono">0{i + 1}.</span>
							<Roll>{n.label}</Roll>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}

function Header() {
	const [open, setOpen] = useState(false);
	const sound = useSound();
	const { resolvedTheme, setTheme } = useTheme();
	const dark = resolvedTheme === "dark";

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [open]);

	return (
		<header className={cn("site-header", open && "is-open")}>
			<nav aria-label="Main" className="flex items-center justify-between gap-4">
				<NavLinks className="hidden items-baseline gap-x-7 md:flex lg:gap-x-9" />
				<Link to="/" onClick={() => setOpen(false)} className="font-display text-[26px] md:hidden"><Mixed>A_sh_ish Gu_le_ria</Mixed></Link>
				<div className="flex gap-2">
					<button type="button" onClick={() => setTheme(dark ? "light" : "dark")} aria-pressed={dark} aria-label="Dark theme" className="icon-btn">
						{dark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
					</button>
					<button type="button" onClick={toggleSound} aria-pressed={sound} aria-label="Sound effects" className="icon-btn">
						{sound ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
					</button>
					<button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="icon-btn w-auto px-3 font-mono text-[13px] uppercase md:hidden">
						{open ? "Close" : "Menu"}
					</button>
				</div>
			</nav>
			{open && (
				<nav id="menu" aria-label="Menu" className="h-[calc(100dvh-88px)] pt-10 md:hidden">
					<NavLinks onNavigate={() => setOpen(false)} className="big-nav flex flex-col gap-5" />
				</nav>
			)}
		</header>
	);
}

const time = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });

function Clock() {
	const [now, setNow] = useState(time);
	useEffect(() => {
		const id = setInterval(() => setNow(time()), 1000);
		return () => clearInterval(id);
	}, []);
	return <span className="tabular-nums">IST {now}</span>;
}

function Footer() {
	const { pathname } = useLocation();
	const name = useRef<HTMLDivElement>(null);
	// The outlined name fills in once it reaches the middle of the screen.
	useScroll(() => {
		const el = name.current;
		if (el) el.toggleAttribute("data-filled", el.getBoundingClientRect().top < window.innerHeight * 0.55);
	});

	return (
		<footer className="px-5 pb-10 md:px-7">
			{pathname !== "/contact" && (
				<section className="grid gap-8 pb-16 pt-32 md:grid-cols-2 md:pt-48">
					<h2 className="font-display text-[clamp(64px,10vw,150px)] leading-[0.95] tracking-[-0.03em]">Let's build <br /><em>something</em></h2>
					<div className="max-w-[46ch] self-center">
						<p className="text-lg leading-snug">An animation video for your startup, a freelance build, or a pipeline that keeps breaking at 2 a.m. Ping me for any of it.</p>
						<Link to="/contact" className="mt-6 inline-flex items-baseline gap-2 font-display text-[32px] italic"><span aria-hidden>↗</span><Roll>Ping me</Roll></Link>
					</div>
				</section>
			)}
			<div className={cn("relative", pathname === "/contact" && "mt-32")}>
				<div aria-hidden className="cells cells-3">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div>
				<div ref={name} aria-hidden className="footer-name"><Mixed>A_sh_ish Gu_le_ria</Mixed></div>
			</div>
			<div className="mt-10 grid grid-cols-2 items-end gap-8 font-mono text-[13px] uppercase md:grid-cols-4">
				<p className="order-last col-span-2 md:order-none">© {new Date().getFullYear()} {PROFILE.name}</p>
				<ul className="space-y-3">
					{FOOTER.map((l) => <li key={l.label}><A href={l.href}><Roll>{l.label}</Roll></A></li>)}
				</ul>
				<div className="flex flex-col items-start gap-3">
					<button type="button" onClick={() => window.scrollTo({ top: 0 })} className="uppercase"><Roll>To top</Roll></button>
					<Clock />
				</div>
			</div>
		</footer>
	);
}

export function Layout() {
	const { pathname, hash, key } = useLocation();
	const navType = useNavigationType();

	useEffect(() => {
		if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
		else if (navType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
	}, [pathname, hash, key, navType]);

	// The page takes its colors from the innermost [data-tone] block at the center of the screen.
	useScroll(() => {
		const x = window.innerWidth / 2;
		const y = window.innerHeight / 2;
		let tone = "white";
		document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
			const r = el.getBoundingClientRect();
			if (r.top <= y && r.bottom >= y && r.left <= x && r.right >= x) tone = el.dataset.tone!;
		});
		if (document.documentElement.dataset.pageTone !== tone) document.documentElement.dataset.pageTone = tone;
	});
	useEffect(() => {
		window.dispatchEvent(new Event("scroll"));
	}, [pathname]);

	useEffect(() => {
		const target = (e: Event) => (e.target as Element).closest?.("a, button");
		const over = (e: PointerEvent) => {
			const el = target(e);
			if (el && !el.contains(e.relatedTarget as Node)) blip(1400, 18, 0.012);
		};
		const click = (e: MouseEvent) => target(e) && blip(520, 60);
		document.addEventListener("pointerover", over);
		document.addEventListener("click", click);
		return () => {
			document.removeEventListener("pointerover", over);
			document.removeEventListener("click", click);
		};
	}, []);

	return (
		<div data-tone={TONES[pathname] ?? "white"}>
			<a href="#main" className="skip-link">Skip to content</a>
			<Header />
			<main id="main" key={pathname} tabIndex={-1} className="page-in outline-none"><Outlet /></main>
			<Footer />
		</div>
	);
}
