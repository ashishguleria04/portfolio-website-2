// The pets, drawn in pencil. Each pose is drawn more than once, so the lines
// "boil" the way hand-drawn animation does.
import { ellipse, pad, Pad, PAPER, Pt, render, smooth } from "./pencil";

export type PetKind = "cat" | "dog";
export const SPRITE = { w: 108, h: 74 };
export const POSE = { stand: [0, 1], walk: [2, 3, 4, 5], air: [6], sleep: [7, 8] };

const GROUND = 72;

function leg(d: Pad, hip: Pt, knee: Pt, foot: Pt, w: number, far = false) {
	const p = smooth([[hip[0] - w, hip[1]], [knee[0] - w * 0.6, knee[1]], [foot[0] - w * 0.5, foot[1] - 3], [foot[0] - w * 0.4, foot[1]], [foot[0] + w * 1.2, foot[1]], [foot[0] + w * 0.9, foot[1] - 3.5], [knee[0] + w * 0.6, knee[1]], [hip[0] + w, hip[1]]]);
	d.fill(p);
	d.line(p, { w: far ? 0.9 : 1.3, a: far ? 0.55 : 0.85, amp: 0.3 });
	if (far) d.hatch(p, { gap: 2.4, a: 0.5 });
}

/** Four legs. `swing` is null when standing still. */
function legs(d: Pad, front: number, back: number, top: number, w: number, swing: number | null, far: boolean) {
	const step = (offset: number): [number, number] => (swing === null ? [0, 0] : [Math.sin(swing + offset) * 9, Math.max(0, Math.cos(swing + offset)) * 6]);
	const [fx, fl] = step(far ? Math.PI : 0);
	const [bx, bl] = step(far ? 0 : Math.PI);
	const s = far ? 6 : 0;
	leg(d, [front + s, top], [front + s + fx * 0.35, top + 12], [front + s + fx, GROUND - fl], w, far);
	leg(d, [back + s, top - 2], [back + s + 4 + bx * 0.2, top + 9], [back + s - 1 + bx, GROUND - bl], w * 1.15, far);
}

function dog(d: Pad, swing: number | null, wag: number) {
	legs(d, 72, 27, 48, 3.4, swing, true);
	d.curve([[25, 33], [16, 29], [8, 22 + wag], [3, 13 + wag * 2]], { w: 2.2, a: 0.8, amp: 0.4 });
	const body = smooth([[22, 36], [30, 31], [44, 31], [58, 31], [67, 28], [72, 21], [76, 13], [83, 8], [90, 10], [94, 15], [102, 18], [105, 21.5], [102, 25.5], [94, 27], [87, 28], [83, 35], [80, 44], [74, 51], [62, 51], [48, 48], [38, 45], [31, 50], [22, 48], [19, 42]], true);
	legs(d, 72, 27, 48, 3.8, swing, false);
	d.fill(body).line(body, { w: 1.5, amp: 0.4 });
	// Saddle patch, belly shadow, then the ear and face.
	d.hatch(smooth([[34, 32], [54, 32], [58, 40], [46, 44], [36, 40]], true), { gap: 2.3, a: 0.65, angle: -64 });
	d.hatch(smooth([[24, 44], [44, 45], [62, 48], [76, 46], [70, 51], [48, 48], [31, 50]], true), { gap: 2.6, a: 0.45, angle: -30 });
	const ear = smooth([[80, 11], [75, 16], [73, 25], [77, 31], [82, 28], [85, 18]], true);
	d.fill(ear).hatch(ear, { gap: 1.6, a: 0.75, angle: 74 }).line(ear, { w: 1.3, amp: 0.3 });
	d.fill(ellipse(91, 14.5, 1.5, 1.9), "#26272c").fill(ellipse(91.5, 13.8, 0.5), PAPER);
	d.fill(ellipse(103.5, 20.3, 2.3, 1.9), "#26272c");
	d.curve([[103, 23], [98, 24.5], [93, 23.5]], { w: 0.9, passes: 1 });
}

function cat(d: Pad, swing: number | null, wag: number) {
	legs(d, 68, 25, 50, 3, swing, true);
	d.curve([[22, 42], [12, 40], [6, 31], [8, 20], [14, 13 + wag], [12, 6 + wag]], { w: 4.6, a: 0.7, amp: 0.3 });
	d.curve([[22, 42], [12, 40], [6, 31], [8, 20], [14, 13 + wag], [12, 6 + wag]], { w: 1.8, a: 1, amp: 0.3, passes: 1, c: PAPER });
	const body = smooth([[20, 43], [27, 37], [40, 35], [54, 37], [66, 35], [76, 34], [80, 42], [75, 52], [62, 54], [46, 53], [34, 52], [24, 54], [18, 50]], true);
	legs(d, 70, 26, 51, 3.4, swing, false);
	d.fill(body).line(body, { w: 1.5, amp: 0.4 });
	[30, 37, 44, 51, 58].forEach((x) => d.curve([[x, 36], [x + 2, 41], [x + 0.5, 46]], { w: 1.7, a: 0.7, amp: 0.3 }));
	d.hatch(smooth([[24, 50], [46, 49], [72, 48], [72, 53], [46, 53], [30, 53]], true), { gap: 2.4, a: 0.45, angle: -30 });
	catHead(d, 84, 26, false);
}

function catHead(d: Pad, x: number, y: number, asleep: boolean) {
	const at = (p: Pt[]): Pt[] => p.map(([a, b]) => [x + a, y + b]);
	const head = smooth(at([[-13, 2], [-12, -7], [-11, -18], [-4, -11], [4, -11], [11, -18], [13, -7], [14, 2], [9, 9], [0, 11], [-9, 9]]), true);
	d.fill(head).line(head, { w: 1.5, amp: 0.35 });
	d.hatch(at([[-10, -15], [-5, -10], [-10, -8]]), { gap: 1.5, a: 0.7 }).hatch(at([[10, -15], [5, -10], [10, -8]]), { gap: 1.5, a: 0.7 });
	[-3.5, 0, 3.5].forEach((s) => d.line(at([[s, -10], [s * 0.8, -6]]), { w: 1.3, a: 0.8, passes: 1 }));
	// Eyes half shut, because she has seen your code.
	[-5.5, 5.5].forEach((s) => {
		if (asleep) return d.curve(at([[s - 3, -1], [s, 1], [s + 3, -1]]), { w: 1.2, amp: 0.1 });
		d.fill(at(ellipse(s, -0.3, 1.5, 2.3)), "#26272c");
		d.line(at([[s - 3.5, -2.6], [s + 3.5, -2.2]]), { w: 1.3, amp: 0.1 });
	});
	d.fill(at([[-1.5, 3], [1.5, 3], [0, 4.7]]), "#26272c");
	d.curve(at([[-4, 6.5], [-2, 7], [0, 5], [2, 7], [4, 6.5]]), { w: 0.9, amp: 0.1, passes: 1 });
	[-1, 1].forEach((s) => [2.5, 5].forEach((w) => d.line(at([[s * 7, w], [s * 20, w * 1.7 - 2.5]]), { w: 0.6, a: 0.7, amp: 0.3, passes: 1 })));
}

function sleep(d: Pad, kind: PetKind, breath: number) {
	if (kind === "cat") {
		const loaf = smooth([[12, 70], [10, 58], [20, 46 - breath], [42, 40 - breath], [66, 43], [82, 54], [88, 66], [78, 72], [44, 73], [22, 73]], true);
		d.fill(loaf).line(loaf, { w: 1.5, amp: 0.4 });
		[26, 35, 44, 53].forEach((x) => d.curve([[x, 45 - breath], [x + 3, 51], [x + 1, 57]], { w: 1.7, a: 0.65, amp: 0.3 }));
		d.hatch(smooth([[16, 66], [46, 66], [74, 66], [70, 72], [24, 72]], true), { gap: 2.4, a: 0.45, angle: -30 });
		catHead(d, 80, 59, true);
		d.curve([[14, 68], [24, 74], [44, 71], [58, 72]], { w: 4.2, a: 0.65, amp: 0.3 }).curve([[14, 68], [24, 74], [44, 71], [58, 72]], { w: 1.5, a: 1, c: PAPER, passes: 1 });
		return;
	}
	d.curve([[16, 66], [8, 70], [3, 67]], { w: 2.2, amp: 0.4 });
	const body = smooth([[14, 68], [16, 56], [28, 50 - breath], [48, 50 - breath], [66, 53], [74, 60], [76, 70], [60, 73], [32, 73]], true);
	d.fill(body).line(body, { w: 1.5, amp: 0.4 });
	d.hatch(smooth([[30, 51], [52, 51], [54, 59], [40, 62], [30, 58]], true), { gap: 2.3, a: 0.65, angle: -64 });
	leg(d, [66, 68], [78, 70], [92, 73], 2.6);
	const head = smooth([[66, 58], [70, 50], [79, 48], [86, 53], [96, 60], [101, 64], [99, 69], [88, 70], [74, 69], [67, 65]], true);
	d.fill(head).line(head, { w: 1.5, amp: 0.35 });
	const ear = smooth([[74, 50], [68, 55], [66, 65], [71, 70], [77, 65], [79, 54]], true);
	d.fill(ear).hatch(ear, { gap: 1.6, a: 0.75, angle: 74 }).line(ear, { w: 1.3, amp: 0.3 });
	d.curve([[84, 57], [87, 59], [90, 58]], { w: 1.2, amp: 0.1 }).fill(ellipse(99.5, 63.5, 2.3, 1.9), "#26272c");
}

const cache = new Map<string, HTMLCanvasElement>();
/** One pose. Drawn on first use, so the page never waits for all of them at once. */
export function sprite(kind: PetKind, i: number) {
	const key = kind + i;
	let canvas = cache.get(key);
	if (!canvas) {
		const figure = kind === "dog" ? dog : cat;
		const d = pad(i * 31 + (kind === "dog" ? 5 : 900));
		if (i < 2) figure(d, null, i * 2.5);
		else if (i < 6) figure(d, ((i - 2) / 4) * Math.PI * 2, i % 2 ? 2 : -1);
		else if (i === 6) figure(d, Math.PI / 2, -4);
		else sleep(d, kind, (i - 7) * 1.5);
		cache.set(key, (canvas = render(SPRITE.w, SPRITE.h, d.marks)));
	}
	return canvas;
}

const urls = new Map<string, string>();
export function spriteUrl(kind: PetKind, i: number) {
	const key = kind + i;
	if (!urls.has(key)) urls.set(key, `url(${sprite(kind, i).toDataURL()})`);
	return urls.get(key)!;
}
