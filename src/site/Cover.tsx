import { CSSProperties } from "react";
import mocksocial from "@/assets/work/mocksocial.webp";
import quantalyze from "@/assets/work/quantalyze.webp";
import solvarch from "@/assets/work/solvarch.webp";
import wealthsense from "@/assets/work/wealthsense.webp";
import { cn } from "@/lib/utils";
import { ArtName, Pixel } from "./pixel";

/* A cover is a flat color with either a screenshot of the live site or a pixel drawing on it. */
const COVERS: Record<string, { bg: string; art?: ArtName; shot?: string }> = {
	MockSocial: { bg: "#ff7a45", shot: mocksocial },
	IdeaLab: { bg: "#ffd23f", art: "bulb" },
	SHEild: { bg: "#f49ac1", art: "shield" },
	Solvarch: { bg: "#8fb8ff", shot: solvarch },
	"WealthSense AI": { bg: "#2fb67c", shot: wealthsense },
	"Quantalyze Habit Tracker": { bg: "#c5ec6a", shot: quantalyze },
	"Advanced B2B Billing": { bg: "#cdbcff", art: "card" },
	Curio: { bg: "#ff9f6b", art: "magnifier" },
	"Multimodal Vision Language Model": { bg: "#8fd3f4", art: "eye" },
	"Project Certify": { bg: "#f0d9ae", art: "certificate" },
	"Website Performance Analyzer Extension": { bg: "#ff8577", art: "bars" },
	HeySpeakers: { bg: "#ffe08a", art: "mic" },
	"Editro Flask Image Editor": { bg: "#a9e4cd", art: "picture" },
	"Login Page (Tailwind CSS)": { bg: "#a9e4cd", art: "lock" },
	"Simple Ad Blocker": { bg: "#ff8577", art: "blocked" },
	"Straight Line in Python": { bg: "#8fb8ff", art: "line" },
	"Python QR Code Generator": { bg: "#e4e2dc", art: "qr" },
	"Python Chatbot": { bg: "#cdbcff", art: "bot" },
	"Snake Game": { bg: "#c5ec6a", art: "snake" },
	"Odin Landing Page": { bg: "#ffd23f", art: "page" },
	Blog: { bg: "#ff9f6b", art: "pen" },
	"@explainedbyashish": { bg: "#8fd3f4", art: "chat" },
	"@ashishjusthopesitgetsbetter": { bg: "#f49ac1", art: "heart" },
};

export function Cover({ name, className }: { name: string; className?: string }) {
	const { bg, art, shot } = COVERS[name];
	return (
		<div aria-hidden className={cn("cover", className)} style={{ "--cover": bg } as CSSProperties}>
			{shot && <img src={shot} alt="" width={1280} height={853} loading="lazy" decoding="async" />}
			{art && <Pixel name={art} />}
		</div>
	);
}
