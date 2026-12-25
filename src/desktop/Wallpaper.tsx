import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { PointerEvent as ReactPointerEvent, useEffect, useRef } from "react";
import { drawingUrl } from "./drawings";
import { beep, fun, useFun } from "./fun";
import { draw, GRAPHITE } from "./pencil";
import { scene } from "./scene";

const SKY = [
	{ id: "cloud", top: "4%", width: 150, delay: -18 },
	{ id: "cloud", top: "6%", width: 104, delay: -74 },
	{ id: "birds", top: "8%", width: 66, delay: -48 },
] as const;

/** Sizes a canvas to the screen and returns a context that draws in CSS pixels. */
function fit(canvas: HTMLCanvasElement) {
	const dpr = Math.min(devicePixelRatio || 1, 2);
	canvas.width = innerWidth * dpr;
	canvas.height = innerHeight * dpr;
	const ctx = canvas.getContext("2d")!;
	ctx.scale(dpr, dpr);
	return ctx;
}

/** The landscape sketches itself, stroke by stroke, whenever day turns to night. */
export function Wallpaper() {
	const ref = useRef<HTMLCanvasElement>(null);
	const night = useTheme().resolvedTheme === "dark";
	const reduced = useReducedMotion();

	useEffect(() => {
		const canvas = ref.current!;
		let raf = 0;
		let timer: ReturnType<typeof setTimeout>;
		const paint = (instant: boolean) => {
			cancelAnimationFrame(raf);
			const ctx = fit(canvas);
			const marks = scene(innerWidth, innerHeight, night);
			if (instant) return marks.forEach((m) => draw(ctx, m));
			let done = 0;
			const start = performance.now();
			const step = (now: number) => {
				const t = Math.min(Math.max((now - start) / 3200, 0), 1);
				for (const to = Math.ceil(marks.length * t); done < to; done++) draw(ctx, marks[done]);
				if (t < 1) raf = requestAnimationFrame(step);
			};
			raf = requestAnimationFrame(step);
		};
		paint(!!reduced);
		const onResize = () => {
			clearTimeout(timer);
			timer = setTimeout(() => paint(true), 150);
		};
		window.addEventListener("resize", onResize);
		return () => {
			cancelAnimationFrame(raf);
			clearTimeout(timer);
			window.removeEventListener("resize", onResize);
		};
	}, [night, reduced]);

	return (
		<div aria-hidden className="wallpaper pointer-events-none select-none absolute inset-0 overflow-hidden">
			<canvas ref={ref} className="drawn absolute inset-0 size-full" />
			{SKY.map((s, i) => (
				<div key={i} className="drift absolute left-0 opacity-70" style={{ top: s.top, animationDelay: `${s.delay}s` }}>
					<img src={drawingUrl(s.id)} alt="" className="drawn" style={{ width: s.width }} />
				</div>
			))}
		</div>
	);
}

/** The desk is paper, so visitors can draw on it. */
export function Doodles() {
	const ref = useRef<HTMLCanvasElement>(null);
	const ctx = useRef<CanvasRenderingContext2D>();
	const drawn = useRef(0);
	const { wipes } = useFun();
	const reduced = useReducedMotion();

	useEffect(() => {
		const canvas = ref.current!;
		ctx.current = fit(canvas);
		const onResize = () => {
			const old = document.createElement("canvas");
			[old.width, old.height] = [canvas.width, canvas.height];
			old.getContext("2d")!.drawImage(canvas, 0, 0);
			ctx.current = fit(canvas);
			const dpr = Math.min(devicePixelRatio || 1, 2);
			ctx.current.drawImage(old, 0, 0, old.width / dpr, old.height / dpr);
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	// Rub everything out with a few big sweeps.
	useEffect(() => {
		if (!wipes) return;
		const c = ctx.current!;
		const [w, h] = [innerWidth, innerHeight];
		const clear = () => c.clearRect(0, 0, w, h);
		if (reduced) return clear();
		const rows = 7;
		const at = (t: number) => {
			const row = Math.min(Math.floor(t * rows), rows - 1);
			const u = t * rows - row;
			return [(row % 2 ? 1 - u : u) * w, ((row + u) / rows) * h];
		};
		let raf = 0;
		let last = 0;
		const start = performance.now();
		const step = (now: number) => {
			const t = Math.min(Math.max((now - start) / 900, 0), 1);
			c.save();
			c.globalCompositeOperation = "destination-out";
			c.lineWidth = (h / rows) * 1.5;
			c.lineCap = c.lineJoin = "round";
			c.beginPath();
			for (let i = 0; i <= 12; i++) c.lineTo(...(at(last + ((t - last) * i) / 12) as [number, number]));
			c.stroke();
			c.restore();
			last = t;
			if (t < 1) raf = requestAnimationFrame(step);
			else clear();
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	}, [wipes, reduced]);

	const start = (e: ReactPointerEvent<HTMLCanvasElement>) => {
		if (e.button !== 0) return;
		e.preventDefault();
		getSelection()?.removeAllRanges();
		const el = e.currentTarget;
		el.setPointerCapture(e.pointerId);
		let [x, y] = [e.clientX, e.clientY];
		let w = 1.8;
		const move = (ev: PointerEvent) => {
			const events = ev.getCoalescedEvents?.() ?? [];
			for (const p of events.length ? events : [ev]) {
				const len = Math.hypot(p.clientX - x, p.clientY - y);
				if (len < 1) continue;
				// Slow strokes press harder; a real pen reports its own pressure.
				const target = p.pointerType === "pen" ? 0.8 + p.pressure * 3.2 : Math.max(1.1, 2.9 - len * 0.07);
				w += (target - w) * 0.35;
				draw(ctx.current!, { p: [[x, y], [p.clientX, p.clientY]], w, a: 0.95, c: GRAPHITE });
				[x, y] = [p.clientX, p.clientY];
				drawn.current += len;
			}
			if (drawn.current > 40) fun.doodled();
			if (drawn.current > 700) fun.find("doodle");
		};
		const end = () => {
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerup", end);
			el.removeEventListener("pointercancel", end);
		};
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", end);
		el.addEventListener("pointercancel", end);
	};

	return <canvas ref={ref} aria-label="Blank paper. Drag to draw on it." onPointerDown={start} className="drawn pencil-cursor absolute inset-0 size-full touch-none select-none" />;
}

export function Eraser() {
	const { doodles } = useFun();
	if (!doodles) return null;
	return (
		<button type="button" onClick={() => { beep(240, 700); fun.erase(); }} className="absolute bottom-5 right-5 z-20 flex flex-col items-center transition-transform hover:-rotate-6">
			<img src={drawingUrl("eraser")} alt="" className="drawn w-16" />
			<span className="halo font-hand text-xl leading-none">rub it out</span>
		</button>
	);
}

/** Wobble and grain for anything the browser draws as text. */
export function PencilFilters() {
	return (
		<svg aria-hidden width="0" height="0" className="absolute">
			{[["pencil", 4], ["pencil-2", 11], ["pencil-3", 19]].map(([id, seed]) => (
				<filter key={id} id={String(id)} x="-4%" y="-12%" width="108%" height="124%">
					<feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed={seed} result="wobble" />
					<feDisplacementMap in="SourceGraphic" in2="wobble" scale="6" result="line" />
					<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" result="tooth" />
					<feColorMatrix in="tooth" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 2.05" result="gaps" />
					<feComposite in="line" in2="gaps" operator="in" />
				</filter>
			))}
			{[1, 2, 3].map((n) => (
				<filter key={n} id={`boil-${n}`} x="0" y="0" width="100%" height="100%">
					<feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="1" seed={n * 7} />
					<feDisplacementMap in="SourceGraphic" scale="7" />
				</filter>
			))}
		</svg>
	);
}

