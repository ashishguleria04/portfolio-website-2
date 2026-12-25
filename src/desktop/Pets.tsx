import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { beep, fun } from "./fun";
import { PetKind, POSE, SPRITE, spriteUrl } from "./sprites";

const SCALE = 0.95;
const W = SPRITE.w * SCALE;
const H = SPRITE.h * SCALE;

const PETS: { kind: PetKind; name: string; lines: string[] }[] = [
	{
		kind: "dog",
		name: "Pointer the dog",
		lines: ["Woof! I'm Pointer. I point at things.", "fetch('/stick')", "await treats;", "Who's a good *boy? Dereference me and find out.", "I chased my tail. Infinite loop.", "Your cursor smells interesting.", "I buried a bone at 0x7ffe. Can't free() it.", "I'm only a rough sketch, but I love you."],
	},
	{
		kind: "cat",
		name: "Null the cat",
		lines: ["I'm Null. I don't respond to events.", "undefined until dinner.", "I pushed your process off the table.", "Purr-sistent storage.", "I'm not lazy. I'm lazily evaluated.", "meow !== null", "This window is mine now.", "I was drawn this way.", "Lost my eraser. Still made no mistakes."],
	},
];

interface Body {
	x: number; y: number; vx: number; vy: number; dir: 1 | -1;
	mode: "walk" | "idle" | "sleep" | "drag";
	until: number; dragged: number; frame: number;
}
interface Platform { l: number; r: number; top: number; dock?: boolean }

/** Pets stand on whatever is on screen: the floor, the Dock and open windows. */
function scan(): Platform[] {
	const list: Platform[] = [{ l: -1e4, r: 1e4, top: innerHeight - 4 }];
	const dock = document.querySelector("[data-dock-bar]")?.getBoundingClientRect();
	if (dock) list.push({ l: dock.left, r: dock.right, top: dock.top, dock: true });
	document.querySelectorAll("[data-win]:not([aria-hidden=true])").forEach((el) => {
		const r = el.getBoundingClientRect();
		if (r.top > 78) list.push({ l: r.left, r: r.right, top: r.top });
	});
	return list;
}

export function Pets() {
	const reduced = useReducedMotion();
	const els = useRef<(HTMLDivElement | null)[]>([]);
	const bodies = useRef<Body[]>([]);
	const [says, setSays] = useState<(string | null)[]>([null, null]);
	const [hearts, setHearts] = useState<{ id: number; pet: number }[]>([]);
	const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

	const say = useCallback((i: number, text: string) => {
		clearTimeout(timers.current[i]);
		setSays((s) => s.map((v, j) => (j === i ? text : v)));
		timers.current[i] = setTimeout(() => setSays((s) => s.map((v, j) => (j === i ? null : v))), 3600);
	}, []);

	const pet = (i: number) => {
		const b = bodies.current[i];
		b.mode = "idle";
		b.until = performance.now() + 3000;
		if (!reduced) b.vy = -7;
		beep(i ? 620 : 300, 120);
		say(i, PETS[i].lines[Math.floor(Math.random() * PETS[i].lines.length)]);
		const id = Date.now();
		setHearts((h) => [...h, { id, pet: i }]);
		setTimeout(() => setHearts((h) => h.filter((v) => v.id !== id)), 900);
	};

	useEffect(() => {
		bodies.current = PETS.map((_, i) => ({ x: innerWidth * (i ? 0.62 : 0.34), y: -90 - i * 160, vx: 0, vy: 0, dir: i ? -1 : 1, mode: "idle", until: 0, dragged: -1e5, frame: -1 }));
		const mouse = { x: 0, y: 0, at: -1e5 };
		const onMove = (e: PointerEvent) => Object.assign(mouse, { x: e.clientX, y: e.clientY, at: performance.now() });
		window.addEventListener("pointermove", onMove);

		let raf = 0;
		let last = performance.now();
		let scanned = 0;
		let met = 0;
		let platforms = scan();

		const step = (now: number) => {
			// The first frame can be stamped before `last`; time must not run backwards.
			const dt = Math.min(Math.max((now - last) / 16.67, 0), 3);
			last = now;
			if (now - scanned > 100) {
				platforms = scan();
				scanned = now;
			}

			bodies.current.forEach((b, i) => {
				const isDog = i === 0;
				if (b.mode !== "drag") {
					const over = platforms.filter((p) => b.x + W * 0.7 > p.l && b.x + W * 0.3 < p.r);
					const foot = b.y + H;
					const on = b.vy >= 0 ? over.find((p) => Math.abs(p.top - foot) <= 10) : undefined;
					if (on) {
						b.y = on.top - H;
						b.vy = 0;
						b.vx *= 0.8 ** dt;
						let speed = isDog ? 1.5 : 0.9;
						if (now > b.until) {
							const r = Math.random();
							b.mode = reduced ? "idle" : isDog ? (r < 0.65 ? "walk" : r < 0.93 ? "idle" : "sleep") : r < 0.42 ? "walk" : r < 0.62 ? "idle" : "sleep";
							b.dir = Math.random() < 0.5 ? 1 : -1;
							b.until = now + 2200 + Math.random() * 4200;
						}
						// The dog chases a moving cursor. The cat does not care.
						const gap = mouse.x - (b.x + W / 2);
						if (isDog && !reduced && now - mouse.at < 1200 && Math.abs(gap) > 70 && Math.abs(mouse.y - b.y) < 260) {
							b.mode = "walk";
							b.dir = gap > 0 ? 1 : -1;
							b.until = now + 900;
							speed = 3.2;
						}
						if (b.mode === "walk") {
							b.x += b.dir * speed * dt;
							// Hop up onto the Dock instead of vanishing behind it.
							const dock = platforms.find((p) => p.dock);
							const edge = dock && (b.dir > 0 ? dock.l - (b.x + W) : b.x - dock.r);
							if (dock && on.top > dock.top + 10 && edge! < 16 && edge! > -20) {
								b.vy = -14;
								b.vx = b.dir * 3;
							}
						}
					} else {
						b.vy = Math.min(b.vy + 0.85 * dt, 24);
						const next = b.y + b.vy * dt;
						const land = over.filter((p) => foot <= p.top + 1 && next + H >= p.top).sort((a, c) => a.top - c.top)[0];
						b.y = land && b.vy > 0 ? land.top - H : next;
					}
					b.x += b.vx * dt;
					b.y = Math.min(b.y, innerHeight - 4 - H); // in case the screen shrank
					if (b.x < 0 || b.x > innerWidth - W) {
						b.x = Math.min(Math.max(b.x, 0), innerWidth - W);
						b.dir = b.x <= 0 ? 1 : -1;
						b.vx *= -0.6;
					}
				}

				const el = els.current[i];
				if (!el) return;
				const cycle = (pose: number[], ms: number) => pose[Math.floor(now / ms) % pose.length];
				const frame = b.mode === "sleep" ? cycle(POSE.sleep, 900) : b.mode === "drag" || b.vy !== 0 ? POSE.air[0] : b.mode === "walk" ? cycle(POSE.walk, isDog ? 110 : 170) : cycle(POSE.stand, 420);
				const cx = b.x + W / 2;
				el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
				el.style.setProperty("--shift", `${Math.min(Math.max(cx, 116), innerWidth - 116) - cx}px`);
				const sprite = el.querySelector<HTMLElement>("[data-sprite]")!;
				sprite.style.transform = `scaleX(${b.dir})`;
				if (frame !== b.frame) {
					sprite.style.backgroundImage = spriteUrl(PETS[i].kind, frame);
					b.frame = frame;
				}
			});

			const [dog, cat] = bodies.current;
			const introduced = now - Math.max(dog.dragged, cat.dragged) < 7000;
			if (Math.abs(dog.x - cat.x) < 64 && Math.abs(dog.y - cat.y) < 40 && now - met > (introduced ? 1500 : 20000)) {
				met = now;
				say(0, "NullPointerException!");
				say(1, "I told you we shouldn't meet.");
				const side = dog.x < cat.x ? -1 : 1;
				[dog, cat].forEach((b, i) => {
					if (b.mode === "drag") return;
					b.vy = -11;
					b.vx = side * (i ? -9 : 9);
					b.mode = "idle";
					b.until = now + 1600;
				});
				if (introduced) fun.find("npe");
			}
			raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);

		const chatter = setInterval(() => {
			const i = Math.random() < 0.5 ? 0 : 1;
			say(i, bodies.current[i].mode === "sleep" ? "zzz… git push… zzz" : PETS[i].lines[Math.floor(Math.random() * PETS[i].lines.length)]);
		}, 16000);
		const hello = setTimeout(() => say(0, "Hi! Pet me. Or throw me. I'm a Pointer, not a cop."), 1800);
		const pending = timers.current;
		return () => {
			cancelAnimationFrame(raf);
			clearInterval(chatter);
			clearTimeout(hello);
			pending.forEach(clearTimeout);
			window.removeEventListener("pointermove", onMove);
		};
	}, [reduced, say]);

	const grab = (i: number) => (e: ReactPointerEvent<HTMLButtonElement>) => {
		const el = e.currentTarget;
		const b = bodies.current[i];
		const start = { x: e.clientX, y: e.clientY };
		const off = { x: e.clientX - b.x, y: e.clientY - b.y };
		let prev = { x: e.clientX, y: e.clientY };
		let moved = false;
		el.setPointerCapture(e.pointerId);
		const move = (ev: PointerEvent) => {
			if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
			if (!moved) say(i, i ? "Unhand me." : "Wheee!");
			moved = true;
			b.mode = "drag";
			b.x = ev.clientX - off.x;
			b.y = ev.clientY - off.y;
			b.vx = (ev.clientX - prev.x) * 0.9;
			b.vy = (ev.clientY - prev.y) * 0.9;
			b.dragged = performance.now();
			prev = { x: ev.clientX, y: ev.clientY };
		};
		const end = () => {
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerup", end);
			el.removeEventListener("pointercancel", end);
			if (!moved) return pet(i);
			b.mode = "idle";
			b.until = performance.now() + 1500;
			b.vx = Math.max(-22, Math.min(22, b.vx));
			b.vy = Math.max(-22, Math.min(22, b.vy)) || 0.1;
		};
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", end);
		el.addEventListener("pointercancel", end);
	};

	return (
		<div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
			{PETS.map((p, i) => (
				<div key={p.kind} ref={(el) => { els.current[i] = el; }} className="absolute left-0 top-0 will-change-transform" style={{ width: W, height: H, transform: "translateY(-200px)" }}>
					<AnimatePresence>
						{says[i] && (
							<motion.p
								key={says[i]}
								initial={{ opacity: 0, scale: 0.5 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.7 }}
								transition={{ type: "spring", stiffness: 500, damping: 22 }}
								className="absolute bottom-full left-[calc(50%-105px+var(--shift,0px))] frame mb-3 w-[210px] bg-background px-3 pb-1 pt-2 text-center font-hand text-[19px] leading-[1.15] text-foreground"
							>
								{says[i]}
							</motion.p>
						)}
					</AnimatePresence>
					{hearts.filter((h) => h.pet === i).map((h) => (
						<motion.svg key={h.id} aria-hidden viewBox="0 0 16 16" initial={{ y: 0, opacity: 1, scale: 0.6 }} animate={{ y: -46, opacity: 0, scale: 1.6 }} transition={{ duration: 0.85 }} className="absolute left-9 top-0 size-6">
							<path d="M8 14L2 8a3.6 3.6 0 0 1 6-4 3.6 3.6 0 0 1 6 4z" fill="none" stroke="hsl(var(--destructive))" strokeWidth="1.3" strokeLinejoin="round" />
						</motion.svg>
					))}
					<button
						type="button"
						aria-label={`Pet ${p.name}`}
						onPointerDown={grab(i)}
						onClick={(e) => e.detail === 0 && pet(i)}
						className="pointer-events-auto block size-full cursor-grab touch-none rounded-lg active:cursor-grabbing"
					>
						<span data-sprite aria-hidden className="drawn block size-full bg-contain bg-no-repeat" />
					</button>
				</div>
			))}
		</div>
	);
}
