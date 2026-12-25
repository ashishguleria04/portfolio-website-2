import { motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { PointerEvent as ReactPointerEvent, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { APP_IDS, APPS, useWindowActions, WindowState } from "./windows";

export const MENU_H = 28;
export const DOCK_H = 84;
const WIDGETS_W = 300;
const MIN_W = 380;
const MIN_H = 280;

type Rect = { x: number; y: number; w: number; h: number };

const area = () => ({ w: window.innerWidth, h: window.innerHeight - MENU_H - DOCK_H });

function initialRect(id: WindowState["id"]): Rect {
	const { w: aw, h: ah } = area();
	// Leave the widget column visible when there is room for it.
	const left = aw >= 1180 ? WIDGETS_W : 0;
	const w = Math.min(APPS[id].w, aw - left - 32);
	const h = Math.min(APPS[id].h, ah - 20);
	const step = (APP_IDS.indexOf(id) % 5) * 22 - 44;
	const x = left + (aw - left - w) / 2 + step;
	const y = (ah - h) / 2 + step / 2;
	return { x: Math.max(left + 8, Math.min(x, aw - w - 8)), y: MENU_H + Math.max(8, Math.min(y, ah - h - 4)), w, h };
}

/** Keeps the title bar reachable no matter where the window is dragged. */
const clampPos = (r: Rect): Rect => ({
	...r,
	x: Math.min(Math.max(r.x, 90 - r.w), window.innerWidth - 90),
	y: Math.min(Math.max(r.y, MENU_H), window.innerHeight - DOCK_H - 30),
});

const EDGES = {
	n: "inset-x-3 -top-1 h-2 cursor-ns-resize",
	s: "inset-x-3 -bottom-1 h-2 cursor-ns-resize",
	w: "inset-y-3 -left-1 w-2 cursor-ew-resize",
	e: "inset-y-3 -right-1 w-2 cursor-ew-resize",
	nw: "-left-1 -top-1 size-4 cursor-nwse-resize",
	se: "-bottom-1 -right-1 size-4 cursor-nwse-resize",
	ne: "-right-1 -top-1 size-4 cursor-nesw-resize",
	sw: "-bottom-1 -left-1 size-4 cursor-nesw-resize",
};

interface Props {
	win: WindowState;
	active: boolean;
	children: ReactNode;
}

export function Window({ win, active, children }: Props) {
	const { id, minimized, z } = win;
	const { close, focus, minimize } = useWindowActions();
	const isMobile = useIsMobile();
	const [rect, setRect] = useState(() => initialRect(id));
	const [zoomed, setZoomed] = useState(false);
	const [moving, setMoving] = useState(false);
	const [dockOffset, setDockOffset] = useState({ x: 0, y: 400 });
	const ref = useRef<HTMLDivElement>(null);
	const title = APPS[id].title;

	useEffect(() => {
		const onResize = () => setRect((r) => clampPos({ ...r, w: Math.min(r.w, area().w - 16), h: Math.min(r.h, area().h - 12) }));
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	useEffect(() => {
		if (active && !ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true });
	}, [active]);

	// Aim the minimize animation at this app's Dock icon.
	useLayoutEffect(() => {
		if (!minimized) return;
		const icon = document.querySelector(`[data-dock="${id}"]`)?.getBoundingClientRect();
		const box = ref.current?.getBoundingClientRect();
		if (icon && box) setDockOffset({ x: icon.x + icon.width / 2 - (box.x + box.width / 2), y: icon.y + icon.height / 2 - (box.y + box.height / 2) });
	}, [minimized, id]);

	const full = isMobile || zoomed;
	const frame: Rect = full
		? { x: 0, y: MENU_H, w: window.innerWidth, h: window.innerHeight - MENU_H - (isMobile ? DOCK_H : DOCK_H - 4) }
		: rect;

	const track = (e: ReactPointerEvent, onMove: (dx: number, dy: number) => void) => {
		if (e.button !== 0 || full) return;
		const el = e.currentTarget as HTMLElement;
		const { clientX, clientY } = e;
		el.setPointerCapture(e.pointerId);
		setMoving(true);
		const move = (ev: PointerEvent) => onMove(ev.clientX - clientX, ev.clientY - clientY);
		const end = () => {
			setMoving(false);
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerup", end);
			el.removeEventListener("pointercancel", end);
		};
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", end);
		el.addEventListener("pointercancel", end);
	};

	const startDrag = (e: ReactPointerEvent) => {
		if ((e.target as HTMLElement).closest("button, a, input")) return;
		const from = rect;
		track(e, (dx, dy) => setRect(clampPos({ ...from, x: from.x + dx, y: from.y + dy })));
	};

	const startResize = (edge: string) => (e: ReactPointerEvent) => {
		const from = rect;
		track(e, (dx, dy) => {
			const next = { ...from };
			if (edge.includes("e")) next.w = Math.max(MIN_W, from.w + dx);
			if (edge.includes("s")) next.h = Math.max(MIN_H, from.h + dy);
			if (edge.includes("w")) {
				next.w = Math.max(MIN_W, from.w - dx);
				next.x = from.x + from.w - next.w;
			}
			if (edge.includes("n")) {
				next.y = Math.max(MENU_H, Math.min(from.y + dy, from.y + from.h - MIN_H));
				next.h = from.y + from.h - next.y;
			}
			setRect(next);
		});
	};

	const lights = [
		{ label: "Close", color: "bg-[#ff5f57]", icon: X, run: () => close(id) },
		{ label: "Minimize", color: "bg-[#febc2e]", icon: Minus, run: () => minimize(id) },
		{ label: zoomed ? "Restore" : "Zoom", color: "bg-[#28c840]", icon: Plus, run: () => setZoomed((v) => !v), desktopOnly: true },
	];

	return (
		<div
			className={cn("absolute left-0 top-0", !moving && "transition-[transform,width,height] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]", minimized && "pointer-events-none")}
			style={{ transform: `translate3d(${frame.x}px, ${frame.y}px, 0)`, width: frame.w, height: frame.h, zIndex: z }}
		>
			<motion.div
				ref={ref}
				role="dialog"
				aria-label={title}
				aria-hidden={minimized}
				// React 18 has no typed `inert`; the spread keeps minimized windows out of tab order.
				{...(minimized ? { inert: "" } : {})}
				tabIndex={-1}
				onPointerDownCapture={() => !active && focus(id)}
				initial={{ opacity: 0, scale: 0.94 }}
				animate={minimized ? { opacity: 0, scale: 0.06, ...dockOffset } : { opacity: 1, scale: 1, x: 0, y: 0 }}
				exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
				transition={{ duration: 0.32, ease: [0.3, 0.7, 0.2, 1] }}
				className={cn(
					"relative flex h-full flex-col bg-background text-foreground outline-none focus-visible:ring-0",
					full ? "rounded-none" : "rounded-[11px]",
					active ? "shadow-window" : "shadow-window-idle",
				)}
			>
				<header
					onPointerDown={startDrag}
					onDoubleClick={(e) => !(e.target as HTMLElement).closest("button") && !isMobile && setZoomed((v) => !v)}
					className={cn("relative flex h-10 shrink-0 touch-none select-none items-center border-b border-border bg-sidebar px-3.5", !full && "rounded-t-[11px]")}
				>
					<div className="group/lights z-10 flex">
						{lights.map((l) =>
							l.desktopOnly && isMobile ? null : (
								<button key={l.label} type="button" aria-label={`${l.label} ${title}`} onClick={l.run} className="flex h-10 w-5 items-center justify-center max-md:w-9">
									<span className={cn("flex size-3 items-center justify-center rounded-full max-md:size-4", active || isMobile ? l.color : "bg-foreground/20 group-hover/lights:opacity-100")}>
										<l.icon aria-hidden strokeWidth={3.5} className="size-2 text-black/60 opacity-0 group-focus-within/lights:opacity-100 group-hover/lights:opacity-100 max-md:size-2.5 max-md:opacity-100" />
									</span>
								</button>
							),
						)}
					</div>
					<h2 className={cn("pointer-events-none absolute inset-x-24 truncate text-center text-[13px] font-semibold", !active && "text-muted-foreground")}>{title}</h2>
				</header>
				<div className={cn("min-h-0 flex-1 overflow-hidden", !full && "rounded-b-[11px]")}>{children}</div>
				{!full && Object.entries(EDGES).map(([edge, cls]) => <div key={edge} onPointerDown={startResize(edge)} className={cn("absolute touch-none", cls)} />)}
			</motion.div>
			{/* Embedded pages swallow pointer events; cover them while dragging. */}
			{moving && <div className="fixed inset-0" />}
		</div>
	);
}
