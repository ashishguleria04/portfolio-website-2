import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { drawing, drawingUrl } from "./drawings";
import { draw, GRAPHITE, pad, Pt } from "./pencil";

export const SECRETS = {
	konami: { name: "Knows the Konami code", hint: "Up, up, down, down. You know the rest." },
	npe: { name: "NullPointerException", hint: "Pick up the cat. Introduce it to the dog." },
	sudo: { name: "Has root access", hint: "The terminal only hires people with sudo." },
	crash: { name: "Snapped the lead", hint: "One file on the desktop says not to." },
	vim: { name: "Escaped vim", hint: "Open the editor nobody ever leaves." },
	trash: { name: "Uncrumpled my drafts", hint: "Read something that was thrown away." },
	photo: { name: "Defaced the artist", hint: "My portrait could use some improvements." },
	arcade: { name: "Arcade regular", hint: "Get a decent score in any game." },
	doodle: { name: "Drew on the desk", hint: "The desktop is paper. You have a pencil." },
} as const;

export type SecretId = keyof typeof SECRETS;
export const SECRET_COUNT = Object.keys(SECRETS).length;

const read = <T,>(key: string, fallback: T): T => {
	try {
		return JSON.parse(localStorage.getItem(key) ?? "") as T;
	} catch {
		return fallback;
	}
};
export const store = { read, write: (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } } };

let state = { found: read<SecretId[]>("secrets", []), muted: read("muted", false), pets: true, party: false, crashed: false, confetti: 0, doodles: false, wipes: 0 };
const listeners = new Set<() => void>();
const set = (patch: Partial<typeof state>) => {
	state = { ...state, ...patch };
	listeners.forEach((l) => l());
};

export const useFun = () => useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => state);

let audio: AudioContext | undefined;
/** The sound of a short pencil stroke. Only ever called from a user's click or key press. */
export function beep(pitch = 440, ms = 90) {
	if (state.muted) return;
	try {
		audio ??= new AudioContext();
		const { sampleRate } = audio;
		const length = Math.round((sampleRate * (ms + 70)) / 1000);
		const buffer = audio.createBuffer(1, length, sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < length; i++) {
			const t = i / length;
			// Lead skipping over the tooth of the paper.
			data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) ** 0.7 * (0.6 + 0.4 * Math.sin((i / sampleRate) * 230));
		}
		const source = audio.createBufferSource();
		const tone = audio.createBiquadFilter();
		const gain = audio.createGain();
		source.buffer = buffer;
		tone.type = "bandpass";
		tone.frequency.value = 1400 + pitch * 4;
		tone.Q.value = 1.1;
		gain.gain.value = 0.16;
		source.connect(tone).connect(gain).connect(audio.destination);
		source.start();
	} catch { /* no audio device */ }
}

let partyTimer: ReturnType<typeof setTimeout>;

export const fun = {
	find(id: SecretId) {
		if (state.found.includes(id)) return;
		const found = [...state.found, id];
		const all = found.length === SECRET_COUNT;
		store.write("secrets", found);
		set({ found, confetti: state.confetti + 1 });
		[300, 420, 620].forEach((f, i) => setTimeout(() => beep(f, 110), i * 150));
		toast.custom(
			() => (
				<div role="status" className="sheet w-80 px-5 py-3.5">
					<p className="font-display text-xl italic leading-tight">{all ? "You found every secret" : `Secret ${found.length} of ${SECRET_COUNT}`}</p>
					<p className="mt-1 font-hand text-[22px] leading-tight">{all ? "Certified snoop. Come work with me." : SECRETS[id].name}</p>
				</div>
			),
			{ position: "top-center", duration: 4500, className: "!border-0 !bg-transparent !shadow-none !font-sans" },
		);
	},
	party() {
		clearTimeout(partyTimer);
		set({ party: true });
		partyTimer = setTimeout(() => set({ party: false }), 12000);
	},
	confetti: () => set({ confetti: state.confetti + 1 }),
	crash: (crashed: boolean) => set({ crashed }),
	togglePets: () => set({ pets: !state.pets }),
	toggleMute() {
		store.write("muted", !state.muted);
		set({ muted: !state.muted });
	},
	doodled: () => { if (!state.doodles) set({ doodles: true }); },
	erase: () => set({ doodles: false, wipes: state.wipes + 1 }),
};

/** Someone emptied the sharpener. */
export function Shavings() {
	const { confetti } = useFun();
	const reduced = useReducedMotion();
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!confetti || reduced || !canvas || !ctx) return;
		canvas.width = innerWidth;
		canvas.height = innerHeight;
		const curl = drawing("shaving");
		const bits = Array.from({ length: 90 }, (_, i) => ({
			x: innerWidth * (0.2 + Math.random() * 0.6), y: -30 - Math.random() * 380, vy: 1 + Math.random(),
			r: Math.random() * 6, spin: (Math.random() - 0.5) * 0.07, sway: Math.random() * 6, size: i % 2 ? 22 + Math.random() * 22 : 0,
		}));
		let raf = 0;
		let last = performance.now();
		const step = (now: number) => {
			const dt = Math.min(Math.max((now - last) / 16.67, 0), 3);
			last = now;
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			let falling = false;
			for (const b of bits) {
				b.vy = Math.min(b.vy + 0.06 * dt, b.size ? 3.6 : 6.5);
				b.y += b.vy * dt;
				b.x += Math.sin(b.y / 46 + b.sway) * (b.size ? 1.3 : 0.3) * dt;
				b.r += b.spin * dt;
				if (b.y > canvas.height + 40) continue;
				falling = true;
				ctx.save();
				ctx.translate(b.x, b.y);
				ctx.rotate(b.r);
				ctx.fillStyle = GRAPHITE;
				if (b.size) ctx.drawImage(curl, -b.size / 2, -b.size / 2, b.size, b.size);
				else ctx.fillRect(-1.5, -1, 3, 2);
				ctx.restore();
			}
			if (falling) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	}, [confetti, reduced]);

	return <canvas ref={ref} aria-hidden className="drawn pointer-events-none absolute inset-0 z-[60] size-full" />;
}

export function CrashScreen() {
	const { crashed } = useFun();
	const reduced = useReducedMotion();
	const button = useRef<HTMLButtonElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!crashed) return;
		button.current?.focus();
		beep(60, 900);
		// A furious scribble, pressed harder and harder until the lead goes.
		const ctx = canvas.current!.getContext("2d")!;
		[canvas.current!.width, canvas.current!.height] = [innerWidth, innerHeight];
		const d = pad(Date.now());
		const wide = innerWidth >= 768;
		const [x, w, y, h] = wide ? [innerWidth * 0.52, innerWidth * 0.42, innerHeight * 0.14, innerHeight * 0.62] : [innerWidth * 0.08, innerWidth * 0.84, innerHeight * 0.06, innerHeight * 0.32];
		for (let k = 0; k < 4; k++) {
			d.line(Array.from({ length: 46 }, (_, i): Pt => {
				const v = i / 45;
				const reach = Math.sin(Math.PI * (0.1 + v * 0.85)) * (0.7 + d.r() * 0.3);
				return [x + w / 2 + (i % 2 ? 1 : -1) * (w / 2) * reach, y + v * h + (d.r() - 0.5) * 30];
			}), { w: 1.8 + k * 0.9, a: 0.75, amp: 3, passes: 1 });
		}
		let raf = 0;
		let i = 0;
		const start = performance.now();
		const step = (now: number) => {
			const to = reduced ? 1 : Math.min(Math.max((now - start) / 900, 0), 1);
			for (; i < d.marks.length * to; i++) draw(ctx, d.marks[i]);
			if (to < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	}, [crashed, reduced]);

	if (!crashed) return null;
	return (
		<div role="alertdialog" aria-label="The pencil broke" className="paper absolute inset-0 z-[70] flex flex-col justify-center p-[7vw] text-foreground max-md:justify-end max-md:pb-16">
			<canvas ref={canvas} aria-hidden className="drawn pointer-events-none absolute inset-0 size-full" />
			<div className="relative md:max-w-[42%]">
				<img src={drawingUrl("snapped")} alt="" className="drawn mb-4 w-64 max-md:w-52" />
				<h2 className="grand font-display text-5xl italic leading-none md:text-7xl">The lead snapped.</h2>
				<p className="mt-5 text-lg leading-relaxed">The file said do not open. You opened the file, and you pressed far too hard.</p>
				<p className="mt-2 font-hand text-2xl leading-snug">Null is fine. Null is always fine. That is the problem.</p>
				<button ref={button} type="button" onClick={() => { fun.crash(false); fun.find("crash"); }} className="sheet mt-7 px-6 py-2.5 text-lg font-medium transition-transform hover:-rotate-1">
					Sharpen the pencil
				</button>
			</div>
		</div>
	);
}
