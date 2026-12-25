// Small drawings: icons, clouds, bugs, shavings. Each is drawn once, on first use.
import { BLUE, box, ellipse, GRAPHITE, pad, Pad, Pt, RED, render, smooth } from "./pencil";

const DARK = { gap: 2.2, a: 0.75 };

/** App tile: a ruled square with a little shade in the corner. */
function tile(d: Pad) {
	const p = smooth([[5, 14], [7, 7], [14, 4], [50, 4], [57, 7], [60, 14], [60, 50], [57, 57], [50, 60], [14, 60], [7, 57], [4, 50]], true);
	d.fill(p);
	d.line([[0, 32], [64, 32]], { c: BLUE, a: 0.35, w: 0.9, passes: 1 }).line([[32, 0], [32, 64]], { c: BLUE, a: 0.35, w: 0.9, passes: 1 });
	d.line(p, { w: 1.9, amp: 0.7 });
	d.hatch([[60, 34], [60, 60], [34, 60]], { gap: 3.6, a: 0.42 });
}

const page: Pt[] = [[18, 12], [39, 12], [47, 20], [47, 52], [18, 52]];

const DRAWINGS = {
	experience: [64, 64, (d) => {
		tile(d);
		const bag = box(13, 25, 38, 25);
		d.fill(bag).edges(bag, { w: 1.8 }).curve([[25, 25], [25, 18], [39, 18], [39, 25]], { w: 1.8 });
		d.hatch(box(13, 25, 38, 11), DARK).fill(box(28, 32, 8, 7)).edges(box(28, 32, 8, 7), { w: 1.4, over: 1 });
	}],
	projects: [64, 64, (d) => { tile(d); folder(d, 11, 15, 42, 34); }],
	skills: [64, 64, (d) => {
		// Sphere, cone and cube: the first things anyone is taught to draw.
		tile(d);
		const cone: Pt[] = [[41, 13], [51, 37], [31, 37]];
		d.fill(cone).edges(cone, { w: 1.6, over: 1 }).hatch([[41, 13], [51, 37], [41, 38]], DARK);
		const ball = ellipse(22, 40, 11.5);
		d.fill(ball).line(ball, { w: 1.7 }).hatch(ellipse(24.5, 43, 7.5), DARK).hatch(ellipse(26, 45, 5), { ...DARK, angle: 30 });
		d.fill(box(36, 37, 14, 14)).edges(box(36, 37, 14, 14), { w: 1.6, over: 1 }).hatch(box(43, 37, 7, 14), DARK);
	}],
	mic: [64, 64, (d) => {
		tile(d);
		const head = smooth([[25, 18], [32, 11], [39, 18], [39, 30], [32, 37], [25, 30]], true);
		d.fill(head).line(head, { w: 1.8 }).hatch(head, { gap: 3, a: 0.7 }).hatch(head, { gap: 3, a: 0.7, angle: 58 });
		d.curve([[19, 29], [21, 39], [32, 44], [43, 39], [45, 29]], { w: 1.8 }).line([[32, 44], [32, 53]], { w: 1.8 }).line([[23, 53], [41, 53]], { w: 1.9 });
	}],
	arcade: [64, 64, (d) => {
		tile(d);
		d.line([[32, 41], [32, 24]], { w: 3 });
		const knob = ellipse(32, 18, 7.5);
		d.fill(knob).line(knob, { w: 1.8 }).hatch(ellipse(33.5, 20, 5), DARK);
		const base = smooth([[14, 44], [18, 39], [46, 39], [50, 44], [50, 52], [14, 52]], true);
		d.fill(base).line(base, { w: 1.8 }).hatch([[14, 46], [50, 46], [50, 52], [14, 52]], DARK);
		d.line(ellipse(44, 43, 2), { w: 1.3 });
	}],
	terminal: [64, 64, (d) => {
		tile(d);
		d.hatch(box(10, 11, 44, 42), { gap: 2.7, a: 0.72 }).hatch(box(10, 11, 44, 42), { gap: 3.4, a: 0.5, angle: 38 });
		d.line([[17, 22], [27, 31], [17, 40]], { w: 7, a: 1, c: "#fcfbf8", passes: 1 }).line([[31, 41], [45, 41]], { w: 7, a: 1, c: "#fcfbf8", passes: 1 });
		d.line([[17, 22], [27, 31], [17, 40]], { w: 2.8, a: 1 }).line([[31, 41], [45, 41]], { w: 2.8, a: 1 });
	}],
	browser: [64, 64, (d) => {
		tile(d);
		const globe = ellipse(32, 31, 18);
		d.fill(globe).line(globe, { w: 1.8 }).line(ellipse(32, 31, 7.5, 18), { w: 1.2 }).line([[14, 31], [50, 31]], { w: 1.2 });
		d.curve([[17, 21], [32, 24], [47, 21]], { w: 1.1 }).curve([[17, 41], [32, 38], [47, 41]], { w: 1.1 });
		d.hatch(smooth([[38, 15], [50, 31], [40, 47], [32, 49], [42, 32]], true), DARK);
	}],
	resume: [64, 64, (d) => {
		tile(d);
		d.fill(page).edges(page, { w: 1.7 }).line([[39, 12], [39, 20], [47, 20]], { w: 1.4 }).hatch([[39, 12], [47, 20], [39, 20]], DARK);
		d.line([[23, 21], [33, 21]], { w: 2.4 });
		[28, 33, 38, 43].forEach((y, i) => d.line([[23, y], [i % 2 ? 38 : 42, y]], { w: 1.1, a: 0.6, passes: 1 }));
	}],
	contact: [64, 64, (d) => {
		tile(d);
		const mail = box(12, 19, 40, 28);
		d.fill(mail).edges(mail, { w: 1.8 }).line([[12, 19], [32, 36], [52, 19]], { w: 1.7 }).hatch([[12, 19], [52, 19], [32, 36]], { gap: 2.8, a: 0.55 });
	}],
	trash: [64, 64, (d) => {
		tile(d);
		const ball = smooth([[24, 20], [27, 12], [34, 13], [40, 10], [42, 19]]);
		d.line(ball, { w: 1.4 }).line([[29, 19], [32, 14], [36, 18]], { w: 1.1, passes: 1 });
		const bin: Pt[] = [[17, 21], [47, 21], [43, 53], [21, 53]];
		d.fill(bin).edges(bin, { w: 1.7 }).hatch(bin, { gap: 5, a: 0.75, angle: 60 }).hatch(bin, { gap: 5, a: 0.75, angle: -60 }).line([[15, 21], [49, 21]], { w: 2.4 });
	}],
	tile: [64, 64, tile],
	warning: [64, 64, (d) => {
		tile(d);
		const sign: Pt[] = [[32, 11], [53, 49], [11, 49]];
		d.fill(sign).edges(sign, { w: 2, c: RED, a: 0.95 }).hatch(sign, { c: RED, gap: 3.4, a: 0.45 }).line([[32, 24], [32, 37]], { w: 3.6, a: 1 }).line([[32, 43], [32.5, 43.5]], { w: 4, a: 1 });
	}],
	folder: [64, 52, (d) => folder(d, 5, 6, 54, 41)],
	cloud: [220, 100, (d) => {
		d.curve([[20, 78], [8, 62], [24, 48], [40, 50], [48, 26], [78, 14], [104, 28], [128, 18], [156, 30], [162, 48], [190, 46], [208, 62], [196, 78], [150, 82], [90, 80], [20, 78]], { w: 1.5, a: 0.75, amp: 1 });
		d.hatch(smooth([[52, 74], [110, 60], [192, 60], [190, 76], [120, 79]], true), { gap: 6, a: 0.4, amp: 0.6 });
		d.curve([[70, 48], [82, 38], [96, 44]], { w: 1.1, a: 0.5 }).curve([[128, 48], [142, 38], [154, 48]], { w: 1.1, a: 0.5 });
	}],
	birds: [90, 44, (d) => [[14, 26, 1], [42, 12, 0.8], [66, 30, 0.9]].forEach(([x, y, s]) => d.curve([[x - 11 * s, y - 5 * s], [x - 5 * s, y - 7 * s], [x, y], [x + 6 * s, y - 8 * s], [x + 12 * s, y - 5 * s]], { w: 1.4 }))],
	pencil: [120, 24, (d) => pencil(d)],
	snapped: [240, 90, (d) => {
		const [left, right] = [pad(3), pad(8)];
		pencil(left);
		pencil(right);
		const turn = (p: Pt[], t: number, x: number, y: number): Pt[] => p.map(([a, b]) => [x + a * Math.cos(t) - b * Math.sin(t), y + a * Math.sin(t) + b * Math.cos(t)]);
		const cut = (m: Pad["marks"], keep: (x: number) => boolean, t: number, x: number, y: number) => m.forEach((k) => { const p = k.p.filter(([a]) => keep(a)); if (p.length > 1) d.marks.push({ ...k, p: turn(p, t, x, y) }); });
		cut(left.marks, (x) => x < 62, 0.16, 28, 28);
		cut(right.marks, (x) => x > 60, -0.24, 92, 62);
		d.line([[89, 38], [97, 44], [91, 48], [99, 56]], { w: 1.8 }).line([[150, 48], [143, 54], [150, 59], [146, 66]], { w: 1.8 });
	}],
	eraser: [54, 36, (d) => {
		const top: Pt[] = [[10, 12], [36, 6], [47, 14], [20, 21]];
		const side: Pt[] = [[20, 21], [47, 14], [46, 24], [21, 31]];
		const end: Pt[] = [[10, 12], [20, 21], [21, 31], [10, 21]];
		[top, side, end].forEach((p) => d.fill(p).edges(p, { w: 1.5, over: 1 }));
		d.hatch(side, DARK).hatch(end, { gap: 3, a: 0.5 });
	}],
	bug: [64, 64, (d) => {
		[[20, 0], [32, 3], [44, 0]].forEach(([y, k]) => [-1, 1].forEach((s) => d.line([[32 + s * 11, y + 4], [32 + s * 21, y + k - 1], [32 + s * 26, y + k + 6]], { w: 1.8 })));
		d.curve([[28, 12], [24, 5], [18, 4]], { w: 1.3 }).curve([[36, 12], [40, 5], [46, 4]], { w: 1.3 });
		const head = ellipse(32, 15, 7, 6);
		const shell = ellipse(32, 36, 14.5, 18);
		d.fill(head).line(head, { w: 1.8 }).hatch(head, DARK).fill(shell).line(shell, { w: 2 }).line([[32, 18], [32, 54]], { w: 1.6 });
		d.hatch(smooth([[34, 20], [45, 30], [45, 44], [34, 53]], true), DARK);
		[[25, 30], [24, 42]].forEach(([x, y]) => d.hatch(ellipse(x, y, 3.4), { gap: 1.4, a: 0.9 }).line(ellipse(x, y, 3.4), { w: 1.2 }));
	}],
	flower: [64, 64, (d) => {
		for (let i = 0; i < 6; i++) {
			const t = (i / 6) * Math.PI * 2;
			const p = ellipse(32 + Math.cos(t) * 15, 32 + Math.sin(t) * 15, 9.5);
			d.fill(p).line(p, { w: 1.6 }).line([[32 + Math.cos(t) * 8, 32 + Math.sin(t) * 8], [32 + Math.cos(t) * 17, 32 + Math.sin(t) * 17]], { w: 1, a: 0.55, passes: 1 });
		}
		const eye = ellipse(32, 32, 8);
		d.fill(eye).line(eye, { w: 1.8 }).hatch(eye, { c: BLUE, gap: 1.8, a: 0.9 });
	}],
	scribble: [80, 80, (d) => {
		for (let k = 0; k < 2; k++) d.line(Array.from({ length: 26 }, (_, i): Pt => [(i % 2 ? 66 : 12) + d.r() * 10 - 5, 10 + i * 2.4 + d.r() * 5]), { w: 2, a: 0.9, amp: 1.2, passes: 1 });
	}],
	shaving: [44, 44, (d) => {
		// One curl off the sharpener, with a painted edge.
		const arc = (R: number, n: number, wave = 0): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = -2.7 + (i / n) * 4.1; const q = R + wave * Math.abs(Math.sin((i / n) * Math.PI * 7)); return [22 + Math.cos(t) * q, 24 + Math.sin(t) * q]; });
		const [outer, inner] = [arc(15, 42, 3), arc(5, 14)];
		d.fill([...outer, ...inner.reverse()]).line(outer, { w: 2.4, c: BLUE, a: 0.9 }).line(inner, { w: 1.3 }).line([outer[0], inner[inner.length - 1]], { w: 1.3 }).line([outer[42], inner[0]], { w: 1.3 });
		for (let i = 3; i < 40; i += 6) d.line([outer[i], inner[inner.length - 1 - Math.round((i / 42) * 14)]], { w: 0.8, a: 0.55, passes: 1 });
	}],
	apple: [40, 40, (d) => {
		const p = smooth([[20, 13], [27, 9], [34, 16], [32, 28], [24, 35], [20, 33], [16, 35], [8, 28], [6, 16], [13, 9]], true);
		d.fill(p).line(p, { w: 1.9 }).hatch(smooth([[22, 15], [32, 14], [31, 28], [23, 33]], true), DARK).curve([[20, 13], [21, 6], [25, 3]], { w: 1.8 });
	}],
} satisfies Record<string, [number, number, (d: Pad) => unknown]>;

export type DrawingId = keyof typeof DRAWINGS;

function folder(d: Pad, x: number, y: number, w: number, h: number) {
	const back: Pt[] = [[x, y + h], [x, y], [x + w * 0.34, y], [x + w * 0.44, y + h * 0.17], [x + w, y + h * 0.17], [x + w, y + h]];
	const front = box(x, y + h * 0.32, w, h * 0.68);
	d.fill(back).edges(back, { w: 1.7, over: 1.2 }).hatch([[x, y + 2], [x + w * 0.34, y + 2], [x + w * 0.44, y + h * 0.17], [x + w, y + h * 0.17], [x + w, y + h * 0.32], [x, y + h * 0.32]], DARK);
	d.fill(front).edges(front, { w: 1.8 }).hatch([[x + w, y + h * 0.55], [x + w, y + h], [x + w * 0.5, y + h]], { gap: 3.4, a: 0.45 });
}

/** Points left, tip at (2, 12). */
function pencil(d: Pad) {
	const body: Pt[] = [[24, 4], [100, 4], [100, 20], [24, 20]];
	const wood: Pt[] = [[2, 12], [24, 4], [24, 20]];
	const rubber = smooth([[106, 4], [115, 5], [118, 12], [115, 19], [106, 20]]);
	d.fill([...rubber]).line(rubber, { w: 1.6 }).fill(box(98, 4, 9, 16)).edges(box(98, 4, 9, 16), { w: 1.5, over: 1 });
	[101, 104].forEach((x) => d.line([[x, 4], [x, 20]], { w: 1, passes: 1 }));
	d.fill(body).edges(body, { w: 1.6, over: 1 }).line([[24, 9.5], [98, 9.5]], { w: 1, a: 0.6 }).line([[24, 15], [98, 15]], { w: 1, a: 0.6 }).hatch([[24, 15], [98, 15], [98, 20], [24, 20]], DARK);
	d.fill(wood).edges(wood, { w: 1.5, over: 0 }).fill([[2, 12], [9, 9.5], [9, 14.5]], GRAPHITE);
}

const cache = new Map<DrawingId, HTMLCanvasElement>();
export function drawing(id: DrawingId) {
	let canvas = cache.get(id);
	if (!canvas) {
		const [w, h, make] = DRAWINGS[id];
		const d = pad(id.length * 97 + id.charCodeAt(0));
		make(d);
		cache.set(id, (canvas = render(w, h, d.marks)));
	}
	return canvas;
}

const urls = new Map<DrawingId, string>();
export function drawingUrl(id: DrawingId) {
	if (!urls.has(id)) urls.set(id, drawing(id).toDataURL());
	return urls.get(id)!;
}
