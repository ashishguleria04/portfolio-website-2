import { motion, MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SOCIALS } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { AppIcon, IconId } from "./AppIcon";
import { beep } from "./fun";
import { AppId, APPS, useWindowActions, useWindows } from "./windows";

const DESKTOP_APPS: AppId[] = ["about", "experience", "projects", "skills", "mic", "arcade", "terminal", "browser", "resume", "contact"];
const MOBILE_APPS: AppId[] = ["experience", "projects", "arcade", "resume", "contact"];
const LINKS = (["github", "linkedin"] as const).map((id) => ({ id, ...SOCIALS.find((s) => s.label.toLowerCase() === id)! }));

const SIZE = 48;
const MAX = 76;
const REACH = 130;

interface ItemProps {
	id: IconId;
	label: string;
	mouseX: MotionValue<number>;
	running?: boolean;
	href?: string;
	onClick?: () => void;
}

function DockItem({ id, label, mouseX, running, href, onClick }: ItemProps) {
	const ref = useRef<HTMLDivElement>(null);
	const target = useTransform(mouseX, (x) => {
		const box = ref.current?.getBoundingClientRect();
		if (!box || !Number.isFinite(x)) return SIZE;
		const d = Math.min(Math.abs(x - box.x - box.width / 2) / REACH, 1);
		return SIZE + (MAX - SIZE) * (Math.cos(d * Math.PI) + 1) * 0.5;
	});
	const size = useSpring(target, { stiffness: 380, damping: 30, mass: 0.2 });
	const cls = "block size-full rounded-[24%] transition-transform duration-150 active:scale-90 active:-rotate-6";
	const icon = <AppIcon id={id} />;

	return (
		<motion.div ref={ref} data-dock={id} style={{ width: size, height: size }} className="group relative shrink-0">
			{href ? (
				<a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={cls}>{icon}</a>
			) : (
				<button type="button" onClick={onClick} aria-label={`Open ${label}`} className={cls}>{icon}</button>
			)}
			<span aria-hidden className="frame-sm pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap bg-background px-2.5 py-0.5 text-[15px] italic group-focus-within:block md:group-hover:block">
				{label}
			</span>
			{running && <span aria-hidden className="absolute -bottom-[7px] left-1/2 h-[2px] w-5 -translate-x-1/2 -rotate-3 rounded-full bg-ink" />}
		</motion.div>
	);
}

export function Dock() {
	const mouseX = useMotionValue(Infinity);
	const reduced = useReducedMotion();
	const isMobile = useIsMobile();
	const wins = useWindows();
	const { open } = useWindowActions();

	return (
		<motion.nav
			aria-label="Dock"
			initial={{ y: 110 }}
			animate={{ y: 0 }}
			transition={{ type: "spring", stiffness: 190, damping: 24, delay: 0.1 }}
			className="pointer-events-none absolute inset-x-0 bottom-2 z-40 flex justify-center"
		>
			<div
				data-dock-bar
				onPointerMove={(e) => e.pointerType === "mouse" && !reduced && mouseX.set(e.clientX)}
				onPointerLeave={() => mouseX.set(Infinity)}
				className={cn("sheet pointer-events-auto flex h-[66px] items-end gap-2 px-3 pb-[9px] [--d:6px]", isMobile && "gap-3 px-3")}
			>
				{(isMobile ? MOBILE_APPS : DESKTOP_APPS).map((id, i) => (
					<DockItem key={id} id={id} label={APPS[id].title} mouseX={mouseX} running={wins.some((w) => w.id === id)} onClick={() => { beep(260 + i * 55, 80); open(id); }} />
				))}
				{!isMobile && (
					<>
						<span aria-hidden className="h-11 w-px rotate-2 self-center bg-ink/60 max-lg:hidden" />
						<div className="flex items-end gap-2 max-lg:hidden">
							{LINKS.map((l) => (
								<DockItem key={l.id} id={l.id} label={l.label} mouseX={mouseX} href={l.href} />
							))}
						</div>
						<DockItem id="trash" label={APPS.trash.title} mouseX={mouseX} running={wins.some((w) => w.id === "trash")} onClick={() => open("trash")} />
					</>
				)}
			</div>
		</motion.nav>
	);
}
