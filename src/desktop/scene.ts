// The view from the desk: a Himalayan ridge line, pines and a cabin. Day has a sun, night has a moon.
import { BLUE, box, ellipse, ERASE, Mark, pad, Pad, Pt, random } from "./pencil";

const STEP = 4;

function ridge(W: number, H: number, seed: number, base: number, amp: number, peaks: number) {
	const r = random(seed);
	const tops = Array.from({ length: peaks }, (_, i) => ({ x: ((i + 0.2 + r() * 0.6) / peaks) * 1.16 - 0.08, h: 0.5 + r() * 0.5, w: (0.75 + r() * 0.7) / peaks }));
	const jag = Array.from({ length: 6 }, () => r() * 7);
	return Array.from({ length: Math.ceil(W / STEP) + 1 }, (_, i) => {
		const u = (i * STEP) / W;
		// Peaks stay low in the middle, so the name has clear sky behind it.
		const room = 0.42 + 0.58 * Math.min(1, Math.abs(u - 0.54) * 2.3);
		const tall = Math.max(0, ...tops.map((t) => t.h * (1 - Math.abs(u - t.x) / t.w) ** 1.1 || 0));
		const rough = Math.sin(u * 61 + jag[0]) * 0.02 + Math.sin(u * 163 + jag[1]) * 0.009 + Math.sin(u * 407 + jag[2]) * 0.006;
		return H * (base - (tall * room + rough) * amp);
	});
}

export function pine(d: Pad, x: number, y: number, h: number) {
	const w = h * 0.27;
	d.fill([[x, y - h], [x + w, y - h * 0.08], [x - w, y - h * 0.08]], ERASE);
	d.line([[x, y - h * 1.04], [x + 0.5, y]], { w: 1.3, a: 0.7 });
	const zig: Pt[] = [];
	const rows = Math.max(7, Math.round(h / 7));
	for (let i = 0; i <= rows; i++) {
		const t = i / rows;
		const reach = w * (0.08 + t * 0.92) * (0.72 + d.r() * 0.4);
		const yy = y - h + t * h * 0.9;
		zig.push([x - reach, yy + h * 0.045], [x, yy - h * 0.012], [x + reach, yy + h * 0.05], [x + reach * 0.2, yy + h * 0.02]);
	}
	d.line(zig, { w: 1.2, a: 0.78, amp: 0.7 });
	d.hatch([[x, y - h * 0.92], [x + w * 0.85, y - h * 0.08], [x + w * 0.05, y - h * 0.08]], { gap: 3, a: 0.5, angle: 62 });
}

export function scene(W: number, H: number, night: boolean): Mark[] {
	const d = pad(night ? 11 : 4);
	const { r } = d;
	const small = W < 768;
	const sky: Pt = small ? [W * 0.8, H * 0.09] : [W * 0.815, H * 0.17];
	const R = small ? 26 : Math.min(52, H * 0.062);

	// Blue construction lines come first, and never get rubbed out.
	const guide = { c: BLUE, a: 0.34, w: 1, passes: 1, over: 14 };
	d.line([[-10, H * 0.735], [W + 10, H * 0.735]], guide).line([[W * 0.54, H * 0.06], [W * 0.54, H * 0.95]], guide);
	d.line([[0, H * 0.98], [W * 0.54, H * 0.42]], guide).line([[W, H * 0.98], [W * 0.54, H * 0.42]], guide);
	d.line(ellipse(...sky, R * 1.5), guide).line([[sky[0] - R * 2, sky[1]], [sky[0] + R * 2, sky[1]]], guide).line([[sky[0], sky[1] - R * 2], [sky[0], sky[1] + R * 2]], guide);

	d.line(ellipse(...sky, R), { w: 1.6, a: 0.85, amp: 1 });
	if (night) {
		d.hatch(ellipse(...sky, R), { gap: 9, a: 0.22 });
		[[-0.3, -0.25, 0.2], [0.32, 0.1, 0.15], [-0.1, 0.42, 0.24]].forEach(([x, y, s]) => {
			const crater = ellipse(sky[0] + x * R, sky[1] + y * R, s * R, s * R * 0.85);
			d.line(crater, { w: 1, a: 0.6 }).hatch(crater, { gap: 2.6 });
		});
		for (let i = 0; i < W / 20; i++) {
			const [x, y, s] = [r() * W, r() * H * 0.5 + 34, 1.5 + r() * 4.5];
			if (Math.hypot(x - sky[0], y - sky[1]) < R * 2) continue;
			d.line([[x - s, y], [x + s, y]], { w: 0.9, a: 0.7, passes: 1 }).line([[x, y - s], [x, y + s]], { w: 0.9, a: 0.7, passes: 1 });
		}
	} else {
		d.hatch(ellipse(sky[0] + R * 0.24, sky[1] + R * 0.24, R * 0.68), { gap: 5, a: 0.3 });
		for (let i = 0; i < 22; i++) {
			const t = (i / 22) * Math.PI * 2;
			const [a, b] = [R * 1.28, R * (i % 2 ? 1.62 : 2)];
			d.line([[sky[0] + Math.cos(t) * a, sky[1] + Math.sin(t) * a], [sky[0] + Math.cos(t) * b, sky[1] + Math.sin(t) * b]], { w: 1.2, a: 0.65, passes: 1 });
		}
	}

	const count = small ? 3 : 6;
	const ranges = [
		{ y: ridge(W, H, 21, 0.71, 0.35, count), a: 0.55, w: 1.2 },
		{ y: ridge(W, H, 58, 0.8, 0.27, count + 1), a: 0.75, w: 1.5 },
		{ y: ridge(W, H, 93, 0.895, 0.15, count), a: 0.9, w: 1.7 },
	];
	const cover = (k: number, i: number) => Math.min(H, ...ranges.slice(k + 1).map((n) => n.y[Math.min(Math.max(i, 0), n.y.length - 1)]));
	ranges.forEach(({ y, a, w }, k) => {
		let run: Pt[] = [];
		const flush = () => { if (run.length > 3) d.line(run, { w, a, amp: 0.6 }); run = []; };
		y.forEach((v, i) => (v < cover(k, i) ? run.push([i * STEP, v]) : flush()));
		flush();
		// Shade the faces that turn away from the light.
		for (let x = 3; x < W; x += 4.5 + r() * 3) {
			const i = Math.round(x / STEP);
			const slope = ((y[Math.min(i + 3, y.length - 1)] ?? 0) - (y[Math.max(i - 3, 0)] ?? 0)) / (6 * STEP);
			// Strokes gather in patches; evenly spread they would read as rain.
			const patch = Math.sin(x * 0.021 + k * 2) + Math.sin(x * 0.053 + k);
			if (slope < 0.1 ? r() > 0.05 : patch < -0.7) continue;
			const len = (12 + r() * H * 0.075) * Math.min(1, 0.4 + Math.abs(slope)) * (k === 2 ? 0.6 : 1);
			const from = y[Math.min(i, y.length - 1)] + 3 + r() * 5;
			const end = Math.min(from + len, cover(k, Math.round((x - len * 0.4) / STEP)) - 2);
			if (end - from > 5) d.line([[x, from], [x - (end - from) * 0.4, end]], { w: 0.95, a: a * 0.85, amp: 0.5, passes: 1 });
		}
	});

	const front = ranges[2].y;
	const ground = (x: number) => front[Math.min(Math.max(Math.round(x / STEP), 0), front.length - 1)];
	const trees = small ? [0.06, 0.2, 0.8, 0.94] : [0.015, 0.055, 0.1, 0.135, 0.19, 0.235, 0.3, 0.7, 0.755, 0.785, 0.925, 0.955, 0.99];
	trees.map((u) => ({ x: u * W, y: ground(u * W) + H * (0.02 + r() * 0.06), h: H * (0.1 + r() * 0.09) })).sort((a, b) => a.y - b.y).forEach((t) => pine(d, t.x, t.y, t.h));

	if (!small) cabin(d, W * 0.855, ground(W * 0.855) + H * 0.055, Math.min(1.15, H / 780), night);
	for (let i = 0; i < W / 26; i++) {
		const x = r() * W;
		const y = Math.min(H - 4, ground(x) + 18 + r() * H * 0.13);
		[-3, 0, 3].forEach((s) => d.line([[x + s, y], [x + s * 2, y - 5 - r() * 5]], { w: 0.9, a: 0.6, passes: 1 }));
	}
	return d.marks;
}

function cabin(d: Pad, x: number, y: number, s: number, night: boolean) {
	const at = (p: Pt[]): Pt[] => p.map(([a, b]) => [x + a * s, y + b * s]);
	d.fill(at([[-34, 0], [-34, -28], [-42, -28], [-22, -56], [32, -56], [50, -28], [44, -28], [44, 0]]), ERASE);
	d.edges(at([[-34, 0], [-34, -30], [44, -30], [44, 0]]), { w: 1.4 });
	const roof = at([[-42, -28], [-22, -56], [32, -56], [50, -28]]);
	d.edges(roof, { w: 1.5 }).hatch(roof, { gap: 4, a: 0.65, angle: 64 });
	[-22, -15, -8].forEach((b) => d.line(at([[-34, b], [44, b]]), { w: 0.8, a: 0.45, passes: 1 }));
	const door = at(box(-22, -21, 14, 21));
	const pane = at(box(12, -22, 17, 12));
	d.fill(door, ERASE).edges(door, { w: 1.2, over: 1 }).hatch(door, { gap: 3 });
	d.fill(pane, ERASE).edges(pane, { w: 1.2, over: 1 }).line(at([[20.5, -22], [20.5, -10]]), { passes: 1 }).line(at([[12, -16], [29, -16]]), { passes: 1 });
	if (night) [[-10, -34], [8, -40], [34, -36]].forEach(([a, b]) => d.line(at([[20 + a * 0.5, -16 + b * 0.3], [20 + a, -16 + b * 0.62]]), { w: 0.9, a: 0.4, passes: 1 }));
	d.edges(at(box(14, -70, 9, 16)), { w: 1.2, over: 1 });
	d.curve(at([[19, -72], [12, -84], [25, -95], [15, -108], [30, -122], [22, -138]]), { w: 1.2, a: 0.55 });
}
