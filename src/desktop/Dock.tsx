import { motion, MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SOCIALS } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { AppIcon, IconId } from "./AppIcon";
import { AppId, APPS, useWindowActions, useWindows } from "./windows";

const DESKTOP_APPS: AppId[] = ["about", "experience", "projects", "skills", "resume", "terminal", "browser", "contact"];
const MOBILE_APPS: AppId[] = ["experience", "projects", "resume", "contact"];
const LINKS = (["github", "linkedin"] as const).map((id) => ({ id, ...SOCIALS.find((s) => s.label.toLowerCase() === id)! }));

const SIZE = 50;
const MAX = 74;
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
	const cls = "block size-full rounded-[23%] transition-[filter] active:brightness-75";
	const icon = <AppIcon id={id} />;

	return (
		<motion.div ref={ref} data-dock={id} style={{ width: size, height: size }} className="group relative shrink-0">
			{href ? (
				<a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className={cls}>{icon}</a>
			) : (
				<button type="button" onClick={onClick} aria-label={`Open ${label}`} className={cls}>{icon}</button>
			)}
			<span aria-hidden className="glass pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium shadow-md group-focus-within:block md:group-hover:block">
				{label}
			</span>
			{running && <span aria-hidden className="absolute -bottom-[7px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-black/70 dark:bg-white/80" />}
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
				onPointerMove={(e) => e.pointerType === "mouse" && !reduced && mouseX.set(e.clientX)}
				onPointerLeave={() => mouseX.set(Infinity)}
				className={cn("glass pointer-events-auto flex h-[68px] items-end gap-2.5 rounded-[20px] px-2.5 pb-[9px] shadow-[0_0_0_.5px_rgb(255_255_255/.3),0_12px_36px_rgb(0_0_0/.35)]", isMobile && "gap-5 px-4")}
			>
				{(isMobile ? MOBILE_APPS : DESKTOP_APPS).map((id) => (
					<DockItem key={id} id={id} label={APPS[id].title} mouseX={mouseX} running={wins.some((w) => w.id === id)} onClick={() => open(id)} />
				))}
				{!isMobile && (
					<>
						<span aria-hidden className="mx-0.5 h-12 w-px self-center bg-black/20 dark:bg-white/20" />
						{LINKS.map((l) => (
							<DockItem key={l.id} id={l.id} label={l.label} mouseX={mouseX} href={l.href} />
						))}
					</>
				)}
			</div>
		</motion.nav>
	);
}
