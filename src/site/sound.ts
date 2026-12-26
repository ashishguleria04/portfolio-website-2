import { useSyncExternalStore } from "react";

const KEY = "sound";
let on = localStorage.getItem(KEY) === "on";
let ctx: AudioContext | undefined;
const listeners = new Set<() => void>();

/** A short square-wave blip. Silent unless the visitor has switched sound on. */
export function blip(freq = 880, ms = 40, volume = 0.03) {
	if (!on) return;
	ctx ??= new AudioContext();
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = "square";
	osc.frequency.value = freq;
	gain.gain.setValueAtTime(volume, ctx.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
	osc.connect(gain).connect(ctx.destination);
	osc.start();
	osc.stop(ctx.currentTime + ms / 1000);
}

export function toggleSound() {
	on = !on;
	localStorage.setItem(KEY, on ? "on" : "off");
	blip(660, 90);
	listeners.forEach((l) => l());
}

export const useSound = () =>
	useSyncExternalStore((l) => {
		listeners.add(l);
		return () => listeners.delete(l);
	}, () => on);
