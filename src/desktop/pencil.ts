// A small pencil. Everything drawn on this site goes through these strokes:
// wobbly, pressed harder in the middle, and broken up by the grain of the paper.

export type Pt = [number, number];
export interface Mark { p: Pt[]; w: number; a: number; c: string; fill?: string }
export interface Ink { w?: number; a?: number; c?: string; amp?: number; passes?: number; closed?: boolean; over?: number }

export const GRAPHITE = "#26272c";
export const BLUE = "#4f8cc4";
export const RED = "#bf4038";
export const PAPER = "#fcfbf8";
export const ERASE = "erase";

export const random = (seed: number) => () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const leads = new Map<string, CanvasPattern>();
/** Graphite of one colour, full of tiny gaps where the paper's tooth shows through. */
function lead(ctx: CanvasRenderingContext2D, color: string) {
	const cached = leads.get(color);
	if (cached) return cached;
	const S = 192;
	const tile = document.createElement("canvas");
	tile.width = tile.height = S;
	const t = tile.getContext("2d", { willReadFrequently: true })!;
	t.fillStyle = color;
	t.fillRect(0, 0, S, S);
	const img = t.getImageData(0, 0, S, S);
	const r = random(7);
	const coarse = Array.from({ length: (S / 2) ** 2 }, r);
	for (let i = 0; i < S * S; i++) {
		const v = 0.5 * r() + 0.5 * coarse[(((i / S) | 0) >> 1) * (S / 2) + ((i % S) >> 1)];
		img.data[i * 4 + 3] = 255 * (v > 0.68 ? 0.16 : 1 - v * 0.55);
	}
	t.putImageData(img, 0, 0);
	const pattern = ctx.createPattern(tile, "repeat")!;
	leads.set(color, pattern);
	return pattern;
}

/** Puts one mark on the page. */
export function draw(ctx: CanvasRenderingContext2D, m: Mark) {
	if (m.fill) {
		ctx.globalAlpha = 1;
		ctx.globalCompositeOperation = m.fill === ERASE ? "destination-out" : "source-over";
		ctx.fillStyle = m.fill === ERASE ? "#000" : m.fill;
		ctx.beginPath();
		m.p.forEach(([x, y]) => ctx.lineTo(x, y));
		ctx.fill();
		ctx.globalCompositeOperation = "source-over";
		return;
	}
	ctx.strokeStyle = lead(ctx, m.c);
	ctx.lineCap = "round";
	const n = m.p.length - 1;
	for (let i = 0; i < n; i++) {
		const t = (i + 0.5) / n;
		const press = 0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.9));
		ctx.globalAlpha = m.a * press;
		ctx.lineWidth = m.w * press;
		ctx.beginPath();
		ctx.moveTo(...m.p[i]);
		ctx.lineTo(...m.p[i + 1]);
		ctx.stroke();
	}
	ctx.globalAlpha = 1;
}

/** Smooth line through a few points. */
export function smooth(p: Pt[], closed = false): Pt[] {
	const at = (i: number) => (closed ? p[(i + p.length) % p.length] : p[Math.min(Math.max(i, 0), p.length - 1)]);
	const out: Pt[] = [];
	const spans = closed ? p.length : p.length - 1;
	for (let i = 0; i < spans; i++) {
		const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
		const steps = Math.max(3, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 4));
		for (let s = 0; s < steps; s++) {
			const t = s / steps;
			const f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
			out.push([f(0), f(1)]);
		}
	}
	out.push(closed ? out[0] : p[p.length - 1]);
	return out;
}

export const ellipse = (x: number, y: number, rx: number, ry = rx): Pt[] =>
	Array.from({ length: 25 }, (_, i) => [x + rx * Math.cos((i / 24) * Math.PI * 2 - 2), y + ry * Math.sin((i / 24) * Math.PI * 2 - 2)]);

export const box = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** A page to draw on. Collects marks in the order a hand would make them. */
export function pad(seed: number) {
	const r = random(seed);
	const marks: Mark[] = [];

	const wobble = (p: Pt[], amp: number, over: number): Pt[] => {
		const pts: Pt[] = [];
		const [f1, f2, f3] = [r() * 7, r() * 7, r() * 7];
		let run = 0;
		const push = (x: number, y: number) => pts.push([x + amp * (Math.sin(run * 0.07 + f1) + 0.45 * Math.sin(run * 0.23 + f2)), y + amp * (Math.cos(run * 0.06 + f3) + 0.45 * Math.sin(run * 0.19 + f1))]);
		for (let i = 0; i < p.length - 1; i++) {
			let [[x0, y0], [x1, y1]] = [p[i], p[i + 1]];
			const len = Math.hypot(x1 - x0, y1 - y0) || 1;
			const [dx, dy] = [(x1 - x0) / len, (y1 - y0) / len];
			if (i === 0) [x0, y0] = [x0 - dx * over * r(), y0 - dy * over * r()];
			if (i === p.length - 2) [x1, y1] = [x1 + dx * over * r(), y1 + dy * over * r()];
			const steps = Math.max(1, Math.round(len / 7));
			for (let s = 0; s < steps; s++) {
				push(x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps);
				run += len / steps;
			}
			if (i === p.length - 2) push(x1, y1);
		}
		return pts;
	};

	const self = {
		r,
		marks,
		line(p: Pt[], { w = 1.3, a = 0.8, c = GRAPHITE, amp = 0.5, passes = 2, over = 0 }: Ink = {}) {
			for (let i = 0; i < passes; i++) marks.push({ p: wobble(p, amp, over), w: w * (i ? 0.7 : 1), a: a * (i ? 0.6 : 1), c });
			return self;
		},
		curve: (p: Pt[], o: Ink = {}) => self.line(smooth(p, o.closed), o),
		/** Straight-edged shape. Corners overshoot, like a draughtsman's. */
		edges(p: Pt[], o: Ink = {}) {
			p.forEach((a, i) => self.line([a, p[(i + 1) % p.length]], { over: 2.5, ...o }));
			return self;
		},
		fill(p: Pt[], color = PAPER) {
			marks.push({ p, fill: color, w: 0, a: 1, c: color });
			return self;
		},
		/** Parallel shading strokes clipped to a shape. */
		hatch(p: Pt[], { angle = -58, gap = 4, ...ink }: Ink & { angle?: number; gap?: number } = {}) {
			const t = (angle * Math.PI) / 180;
			const [cos, sin] = [Math.cos(t), Math.sin(t)];
			const q = p.map(([x, y]): Pt => [x * cos + y * sin, y * cos - x * sin]);
			const ys = q.map((v) => v[1]);
			for (let y = Math.min(...ys) + gap * r(); y < Math.max(...ys); y += gap * (0.75 + r() * 0.5)) {
				const xs: number[] = [];
				q.forEach(([x0, y0], i) => {
					const [x1, y1] = q[(i + 1) % q.length];
					if (y0 > y !== y1 > y) xs.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
				});
				xs.sort((a, b) => a - b);
				for (let i = 0; i + 1 < xs.length; i += 2) {
					const [a, b] = [xs[i] + r() * 1.2, xs[i + 1] - r() * 1.2];
					if (b - a > 1) self.line([[a * cos - y * sin, a * sin + y * cos], [b * cos - y * sin, b * sin + y * cos]], { w: 0.9, a: 0.5, amp: 0.25, passes: 1, ...ink });
				}
			}
			return self;
		},
	};
	return self;
}

export type Pad = ReturnType<typeof pad>;

export function render(w: number, h: number, marks: Mark[], scale = 3) {
	const canvas = document.createElement("canvas");
	canvas.width = w * scale;
	canvas.height = h * scale;
	// These get turned into image URLs, and reading them back off the GPU freezes the page.
	const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
	ctx.scale(scale, scale);
	marks.forEach((m) => draw(ctx, m));
	return canvas;
}
