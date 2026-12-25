import { AnimatePresence, motion } from "framer-motion";
import { ComponentType, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { drawing, drawingUrl } from "../drawings";
import { beep, fun, store } from "../fun";
import { BLUE, box, draw as ink, ellipse, GRAPHITE, pad, Pt, render, smooth } from "../pencil";
import { pine } from "../scene";
import { POSE, SPRITE, sprite } from "../sprites";
import { Btn } from "./parts";

interface GameProps {
	onScore: (n: number) => void;
	onOver: (n: number, why: string) => void;
}

const typing = (e: KeyboardEvent) => (e.target as HTMLElement).matches?.("input, textarea");

function Python({ onScore, onOver }: GameProps) {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const canvas = ref.current!;
		const ctx = canvas.getContext("2d")!;
		const N = 17;
		const C = canvas.width / N;
		let snake = [[6, 8], [5, 8], [4, 8]];
		let dir = [1, 0];
		const queue: number[][] = [];
		let food = [12, 8];
		let score = 0;
		let timer: ReturnType<typeof setTimeout>;

		const grid = pad(2);
		for (let i = 0; i <= N; i++) {
			const over = { c: BLUE, a: 0.4, w: 1, passes: 1, over: 0 };
			grid.line([[i * C, 0], [i * C, N * C]], over).line([[0, i * C], [N * C, i * C]], over);
		}
		grid.edges(box(2, 2, N * C - 4, N * C - 4), { w: 2.2, over: 0 });
		const sheet = render(canvas.width, canvas.height, grid.marks, 1);

		// Redrawn from scratch every move, so the snake wriggles even in a straight line.
		const draw = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			ctx.drawImage(sheet, 0, 0);
			ctx.drawImage(drawing("apple"), food[0] * C - 3, food[1] * C - 4, C + 6, C + 6);
			const d = pad(Math.floor(Math.random() * 1e6));
			snake.slice().reverse().forEach(([x, y], k) => {
				const i = snake.length - 1 - k;
				const R = i === 0 ? C * 0.66 : C * (0.6 - 0.2 * (i / snake.length));
				const part = ellipse(x * C + C / 2, y * C + C / 2, R);
				d.fill(part).line(part, { w: 1.9 });
				if (i % 2) d.hatch(part, { gap: 3, a: 0.75, w: 1.2 });
			});
			const [hx, hy] = [snake[0][0] * C + C / 2, snake[0][1] * C + C / 2];
			const [dx, dy] = dir;
			d.line([[hx + dx * C * 0.6, hy + dy * C * 0.6], [hx + dx * C * 0.95, hy + dy * C * 0.95]], { w: 1.6, c: "#bf4038" });
			[-1, 1].forEach((e) => d.fill(ellipse(hx + dx * 5 - dy * e * 6, hy + dy * 5 + dx * e * 6, 2.4), GRAPHITE));
			d.marks.forEach((m) => ink(ctx, m));
		};
		const tick = () => {
			dir = queue.shift() ?? dir;
			const head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
			const wall = head.some((v) => v < 0 || v >= N);
			if (wall || snake.slice(0, -1).some(([x, y]) => x === head[0] && y === head[1])) {
				beep(80, 420);
				return onOver(score, wall ? "IndexError: list index out of range." : "RecursionError: you ate yourself.");
			}
			snake = [head, ...snake];
			if (head[0] === food[0] && head[1] === food[1]) {
				onScore(++score);
				beep(420 + score * 25, 120);
				do food = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
				while (snake.some(([x, y]) => x === food[0] && y === food[1]));
			} else snake.pop();
			draw();
			timer = setTimeout(tick, Math.max(75, 150 - score * 4));
		};
		const turn = (d: number[]) => {
			const now = queue[queue.length - 1] ?? dir;
			// Only right-angle turns; the snake cannot reverse into itself.
			if (queue.length < 3 && now[0] * d[0] + now[1] * d[1] === 0) queue.push(d);
		};
		const KEYS: Record<string, number[]> = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] };
		const onKey = (e: KeyboardEvent) => {
			if (!KEYS[e.key] || typing(e)) return;
			e.preventDefault();
			turn(KEYS[e.key]);
		};
		let from = { x: 0, y: 0 };
		const down = (e: PointerEvent) => { from = { x: e.clientX, y: e.clientY }; };
		const up = (e: PointerEvent) => {
			const dx = e.clientX - from.x;
			const dy = e.clientY - from.y;
			if (Math.hypot(dx, dy) > 18) turn(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
		};
		window.addEventListener("keydown", onKey);
		canvas.addEventListener("pointerdown", down);
		canvas.addEventListener("pointerup", up);
		draw();
		timer = setTimeout(tick, 400);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("keydown", onKey);
			canvas.removeEventListener("pointerdown", down);
			canvas.removeEventListener("pointerup", up);
		};
	}, [onScore, onOver]);
	return <canvas ref={ref} width={476} height={476} aria-label="Snake board" className="drawn mx-auto block h-full max-w-full touch-none object-contain p-3" />;
}

interface Critter { id: number; x: number; y: number; rot: number; feature: boolean; hit?: boolean }

function BugSquash({ onScore, onOver }: GameProps) {
	const [critters, setCritters] = useState<Critter[]>([]);
	const [left, setLeft] = useState(25);
	const score = useRef(0);

	useEffect(() => {
		const start = Date.now();
		let id = 0;
		let spawner: ReturnType<typeof setTimeout>;
		const spawn = () => {
			const c = { id: id++, x: 6 + Math.random() * 82, y: 8 + Math.random() * 74, rot: Math.random() * 360, feature: Math.random() < 0.22 };
			setCritters((list) => [...list, c]);
			setTimeout(() => setCritters((list) => list.filter((v) => v.id !== c.id)), 1600);
			spawner = setTimeout(spawn, Math.max(300, 720 - (Date.now() - start) / 55));
		};
		spawn();
		const clock = setInterval(() => {
			const remaining = 25 - Math.floor((Date.now() - start) / 1000);
			setLeft(Math.max(0, remaining));
			if (remaining <= 0) {
				clearInterval(clock);
				onOver(score.current, score.current > 14 ? "Production is stable. Suspicious." : "Marked as “won't fix”.");
			}
		}, 200);
		return () => {
			clearTimeout(spawner);
			clearInterval(clock);
		};
	}, [onOver]);

	const squash = (c: Critter) => {
		if (c.hit) return;
		score.current = Math.max(0, score.current + (c.feature ? -2 : 1));
		beep(c.feature ? 90 : 420, c.feature ? 300 : 160);
		onScore(score.current);
		setCritters((list) => list.map((v) => (v.id === c.id ? { ...v, hit: true } : v)));
	};

	return (
		<div className="relative h-full overflow-hidden">
			<p className="absolute right-3 top-2 font-display text-3xl italic">{left}s</p>
			<AnimatePresence>
				{critters.map((c) => (
					<motion.button
						key={c.id}
						type="button"
						aria-label={c.feature ? "Feature, leave it alone" : "Bug"}
						onPointerDown={() => squash(c)}
						initial={{ scale: 0, rotate: c.rot }}
						animate={c.hit ? { scale: 1 } : { scale: 1, x: [0, 14, -10, 8], y: [0, -10, 9, 0] }}
						exit={{ opacity: 0 }}
						transition={{ duration: c.hit ? 0.1 : 1.4 }}
						className="absolute size-16"
						style={{ left: `${c.x}%`, top: `${c.y}%` }}
					>
						<img src={drawingUrl(c.feature ? "flower" : "bug")} alt="" draggable={false} className="drawn size-full" />
						{c.hit && <img src={drawingUrl("scribble")} alt="" className="drawn absolute -inset-2 size-20 max-w-none" />}
					</motion.button>
				))}
			</AnimatePresence>
		</div>
	);
}

function PointerRun({ onScore, onOver }: GameProps) {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const canvas = ref.current!;
		const ctx = canvas.getContext("2d")!;
		// Narrow screens show less of the road, but never too little to react.
		const H = canvas.height;
		const W = (canvas.width = Math.max(440, Math.round((H * canvas.clientWidth) / canvas.clientHeight)));
		const GROUND = H - 56;
		const DW = SPRITE.w;
		const DH = SPRITE.h;
		const LABELS = ["null", "nil", "NaN", "void", "404"];
		const poses = [...POSE.walk, ...POSE.air].map((i) => sprite("dog", i));

		// Two looping strips: distant hills, and the ground with its pines.
		const L = 1000;
		const wrap = (m: ReturnType<typeof pad>) => {
			const c = document.createElement("canvas");
			[c.width, c.height] = [L, H];
			const g = c.getContext("2d")!;
			for (const dx of [-L, 0, L]) {
				g.save();
				g.translate(dx, 0);
				m.marks.forEach((k) => ink(g, k));
				g.restore();
			}
			return c;
		};
		const far = pad(8);
		const hills: Pt[] = [[0, 262], [110, 170], [190, 226], [290, 148], [400, 240], [520, 186], [620, 236], [740, 160], [860, 232], [930, 214], [L, 262]];
		far.line(hills, { w: 1.4, a: 0.6, amp: 1.6 });
		hills.forEach(([x, top], i) => {
			const next = hills[i + 1];
			if (!next || next[1] < top) return;
			far.hatch([[x, top + 5], next, [next[0] - 26, next[1] + 26], [x - 8, top + 60]], { gap: 7, a: 0.45, angle: 116 });
		});
		const near = pad(5);
		near.line([[0, GROUND], [L, GROUND]], { w: 2.2, amp: 0.8 });
		[120, 330, 610, 840].forEach((x, i) => pine(near, x, GROUND, 84 + ((i * 37) % 40)));
		for (let x = 14; x < L; x += 32) near.line([[x, GROUND + 14 + (x % 23)], [x + 13, GROUND + 14 + (x % 23)]], { w: 1.1, a: 0.5, passes: 1 });
		const [farStrip, nearStrip] = [wrap(far), wrap(near)];
		const scroll = (strip: HTMLCanvasElement, by: number) => {
			const x = -(by % L);
			ctx.drawImage(strip, x, 0);
			ctx.drawImage(strip, x + L, 0);
		};
		const block = (h: number, label: string) => {
			const d = pad(Math.floor(h * 31));
			const p = box(4, 6, 46, h);
			d.fill(p).edges(p, { w: 1.9 }).hatch([[50, 6 + h * 0.3], [50, 6 + h], [4, 6 + h], [4, 6 + h * 0.75]], { gap: 3.6, a: 0.55 });
			const c = render(56, h + 10, d.marks, 2);
			const g = c.getContext("2d")!;
			g.font = "700 15px 'Courier Prime', monospace";
			g.textAlign = "center";
			g.fillStyle = GRAPHITE;
			g.fillText(label, 27, 6 + h / 2 + 4);
			return c;
		};
		let y = GROUND - DH;
		let vy = 0;
		let speed = 6;
		let score = 0;
		let gap = 60;
		let blocks: { x: number; w: number; h: number; art: HTMLCanvasElement; passed?: boolean }[] = [];
		let run = 0;
		let raf = 0;
		let last = performance.now();

		const jump = () => {
			if (y < GROUND - DH - 1) return;
			vy = -14.5;
			beep(480, 140);
		};
		const frame = (now: number) => {
			const dt = Math.min(Math.max((now - last) / 16.67, 0), 2.5);
			last = now;
			speed += 0.0022 * dt;
			vy += 0.78 * dt;
			y = Math.min(y + vy * dt, GROUND - DH);
			if (y >= GROUND - DH) vy = 0;
			gap -= dt;
			if (gap <= 0) {
				const h = 34 + Math.random() * 28;
				blocks.push({ x: W, w: 46, h, art: block(h, LABELS[Math.floor(Math.random() * LABELS.length)]) });
				gap = 62 + Math.random() * 60 - speed * 1.5;
			}
			run += speed * dt;
			blocks.forEach((b) => { b.x -= speed * dt; });
			blocks = blocks.filter((b) => b.x > -70);

			ctx.clearRect(0, 0, W, H);
			scroll(farStrip, run * 0.25);
			scroll(nearStrip, run);
			let dead = false;
			for (const b of blocks) {
				ctx.drawImage(b.art, b.x - 4, GROUND - b.h - 6, 56, b.h + 10);
				if (b.x < 60 + DW - 30 && b.x + b.w > 60 + 26 && y + DH > GROUND - b.h + 6) dead = true;
				if (!b.passed && b.x + b.w < 60) {
					b.passed = true;
					onScore(++score);
				}
			}
			const pose = y < GROUND - DH - 2 ? 4 : Math.floor(now / 75) % 4;
			ctx.drawImage(poses[pose], 60, y + 2, DW, DH);
			if (dead) {
				beep(70, 420);
				return onOver(score, "Segmentation fault. Good boy, though.");
			}
			raf = requestAnimationFrame(frame);
		};
		const onKey = (e: KeyboardEvent) => {
			if (typing(e) || ![" ", "ArrowUp", "w"].includes(e.key)) return;
			e.preventDefault();
			jump();
		};
		window.addEventListener("keydown", onKey);
		canvas.addEventListener("pointerdown", jump);
		raf = requestAnimationFrame(frame);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("keydown", onKey);
			canvas.removeEventListener("pointerdown", jump);
		};
	}, [onScore, onOver]);
	return <canvas ref={ref} width={700} height={400} aria-label="Runner game" className="drawn block size-full touch-none object-contain" />;
}

const GAMES: { id: string; title: string; how: string; goal: number; Game: ComponentType<GameProps> }[] = [
	{ id: "python", title: "Python", how: "It's Snake, but it's on my resume. Arrow keys, WASD or swipe.", goal: 8, Game: Python },
	{ id: "bugs", title: "Debugging", how: "25 seconds. Scribble out the bugs. Leave the flowers alone, those are features.", goal: 15, Game: BugSquash },
	{ id: "run", title: "Pointer Run", how: "Help the dog jump over null. Space, up arrow or tap.", goal: 10, Game: PointerRun },
];

export function Arcade() {
	const [index, setIndex] = useState(0);
	const [run, setRun] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [score, setScore] = useState(0);
	const [result, setResult] = useState<string>();
	const [best, setBest] = useState<Record<string, number>>(() => store.read("best", {}));
	const game = GAMES[index];

	const onOver = useCallback((n: number, why: string) => {
		setPlaying(false);
		setScore(n);
		setResult(why);
		setBest((b) => {
			const next = { ...b, [GAMES[index].id]: Math.max(n, b[GAMES[index].id] ?? 0) };
			store.write("best", next);
			return next;
		});
		if (n >= GAMES[index].goal) fun.find("arcade");
	}, [index]);

	const start = () => {
		(document.activeElement as HTMLElement)?.blur();
		beep(660, 200);
		setScore(0);
		setRun(run + 1);
		setPlaying(true);
	};

	return (
		<div className="flex h-full flex-col">
			<div className="flex shrink-0 items-center gap-2 rule-b p-2">
				{GAMES.map((g, i) => (
					<button key={g.id} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setPlaying(false); setResult(undefined); setScore(0); }} className={cn("px-3 py-1 text-base max-md:px-2 max-md:py-2", i === index ? "tint bg-primary font-medium text-primary-foreground" : "hover:bg-secondary")}>
						{g.title}
					</button>
				))}
				<p className="ml-auto pr-1 text-right text-base italic tabular-nums">Score {score}<span className="max-md:hidden">, best {best[game.id] ?? 0}</span></p>
			</div>
			<div className={"graph relative min-h-0 flex-1"}>
				{playing ? (
					<game.Game key={run} onScore={setScore} onOver={onOver} />
				) : (
					<div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
						<motion.h3 key={game.id + result} initial={{ clipPath: "inset(-10% 100% -20% 0)" }} animate={{ clipPath: "inset(-10% -5% -20% -5%)" }} transition={{ duration: 0.6, ease: "linear" }} className="grand font-display text-6xl italic md:text-7xl">
							{result ? `You got ${score}` : game.title}
						</motion.h3>
						<p className="max-w-sm text-lg leading-snug">{result ?? game.how}</p>
						<Btn variant="primary" onClick={start} className="h-12 px-9 text-lg">{result ? "Again" : "Play"}</Btn>
						<p className="font-hand text-2xl">Best so far: {best[game.id] ?? 0}</p>
					</div>
				)}
			</div>
		</div>
	);
}
