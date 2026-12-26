import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { blip } from "./sound";

const N = 20;
const SIZE = 480;
const C = SIZE / N;
const KEYS: Record<string, number[]> = {
	ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1],
	ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0],
};

function Board({ onScore, onOver }: { onScore: (n: number) => void; onOver: () => void }) {
	const ref = useRef<HTMLCanvasElement>(null);
	const report = useRef({ onScore, onOver });
	report.current = { onScore, onOver };

	useEffect(() => {
		const canvas = ref.current!;
		const ctx = canvas.getContext("2d")!;
		const ink = getComputedStyle(canvas).color;
		let snake = [[6, 10], [5, 10], [4, 10]];
		let dir = [1, 0];
		let food = [14, 10];
		let score = 0;
		const queue: number[][] = [];
		let timer: ReturnType<typeof setTimeout>;

		const draw = () => {
			ctx.clearRect(0, 0, SIZE, SIZE);
			ctx.fillStyle = "#ff5a36";
			ctx.fillRect(food[0] * C + 4, food[1] * C + 4, C - 8, C - 8);
			ctx.fillStyle = ink;
			snake.forEach(([x, y]) => ctx.fillRect(x * C + 1, y * C + 1, C - 2, C - 2));
		};
		const tick = () => {
			dir = queue.shift() ?? dir;
			const head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
			if (head.some((v) => v < 0 || v >= N) || snake.slice(0, -1).some(([x, y]) => x === head[0] && y === head[1])) {
				blip(110, 300);
				return report.current.onOver();
			}
			snake = [head, ...snake];
			if (head[0] === food[0] && head[1] === food[1]) {
				report.current.onScore(++score);
				blip(520 + score * 20, 70);
				do food = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
				while (snake.some(([x, y]) => x === food[0] && y === food[1]));
			} else snake.pop();
			draw();
			timer = setTimeout(tick, Math.max(65, 140 - score * 3));
		};
		const turn = (d: number[]) => {
			// Only right-angle turns; the snake cannot reverse into itself.
			const now = queue[queue.length - 1] ?? dir;
			if (queue.length < 3 && now[0] * d[0] + now[1] * d[1] === 0) queue.push(d);
		};
		const onKey = (e: KeyboardEvent) => {
			if (!KEYS[e.key]) return;
			e.preventDefault();
			turn(KEYS[e.key]);
		};
		let from = { x: 0, y: 0 };
		const down = (e: PointerEvent) => {
			from = { x: e.clientX, y: e.clientY };
			canvas.setPointerCapture(e.pointerId);
		};
		const up = (e: PointerEvent) => {
			const dx = e.clientX - from.x;
			const dy = e.clientY - from.y;
			if (Math.hypot(dx, dy) > 18) turn(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
		};
		window.addEventListener("keydown", onKey);
		canvas.addEventListener("pointerdown", down);
		canvas.addEventListener("pointerup", up);
		draw();
		timer = setTimeout(tick, 500);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("keydown", onKey);
			canvas.removeEventListener("pointerdown", down);
			canvas.removeEventListener("pointerup", up);
		};
	}, []);

	return <canvas ref={ref} width={SIZE} height={SIZE} aria-label="Snake board" className="snake-board" />;
}

export function Snake({ onClose }: { onClose: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const [score, setScore] = useState(0);
	const [best, setBest] = useState(() => Number(localStorage.getItem("snake-best")) || 0);
	const [round, setRound] = useState(0);
	const [over, setOver] = useState(false);

	useEffect(() => {
		dialog.current?.showModal();
	}, []);

	const again = () => {
		setScore(0);
		setOver(false);
		setRound((r) => r + 1);
	};
	const onScore = (n: number) => {
		setScore(n);
		if (n > best) {
			setBest(n);
			localStorage.setItem("snake-best", String(n));
		}
	};

	return (
		<dialog ref={dialog} onClose={onClose} aria-label="Snake" className="snake-dialog">
			<div className="flex items-center justify-between font-mono text-[13px] uppercase">
				<p aria-live="polite">Score {score} / Best {best}</p>
				<button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="icon-btn"><X aria-hidden className="size-4" /></button>
			</div>
			<div className="relative mt-3">
				<Board key={round} onScore={onScore} onOver={() => setOver(true)} />
				{over && (
					<div className="absolute inset-0 flex flex-col items-center justify-center gap-4 snake-over">
						<p className="font-display text-6xl italic">Game over</p>
						<button type="button" autoFocus onClick={again} className="btn">Play again</button>
					</div>
				)}
			</div>
			<p className="mt-3 font-mono text-[12px] uppercase text-[var(--mute)]">Arrow keys, WASD or swipe</p>
		</dialog>
	);
}
