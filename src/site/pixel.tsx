import { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/* Bitmaps, one string per row. "#" is ink, "o" is paper, "c" is the tile color, "." is empty. */
const ART = {
	snakeWord: ["####.#..#.####.#..#.####", "#....##.#.#..#.#.#..#...", "####.#.##.####.##...###.", "...#.#..#.#..#.#.#..#...", "####.#..#.#..#.#..#.####"],
	bulb: ["......#......", ".#....#....#.", "..#.......#..", "....#####....", "...#ooooo#...", "..#ooooooo#..", "..#ooooooo#..", "#.#oo#o#oo#.#", "..#oo###oo#..", "...#oo#oo#...", "....#o#o#....", "....#####....", "....#ooo#....", "....#####....", ".....###....."],
	shield: ["......#......", "....##o##....", ".###ooooo###.", ".#ooooooooo#.", ".#ooo###ooo#.", ".#oo#ooo#oo#.", ".#oo#o#o#oo#.", ".#oo#ooo#oo#.", ".#ooo###ooo#.", "..#ooooooo#..", "..#ooooooo#..", "...#ooooo#...", "....##o##....", "......#......"],
	card: ["################", "#oooooooooooooo#", "#oooooooooooooo#", "################", "################", "#oooooooooooooo#", "#o###oooooo##oo#", "#oooooooooo##oo#", "#oooooooooooooo#", "################"],
	magnifier: ["...#####.....", "..#ooooo#....", ".#ooooooo#...", "#oo#ooo#oo#..", "#ooooooooo#..", "#oo#ooo#oo#..", "#ooo###ooo#..", ".#ooooooo#...", "..#ooooo##...", "...#######...", ".......####..", "........####.", ".........##.."],
	eye: [".....#####.....", "...##ooooo##...", "..#ooo###ooo#..", ".#ooo##o##ooo#.", "#oooo#####oooo#", ".#ooo#####ooo#.", "..#ooo###ooo#..", "...##ooooo##...", ".....#####....."],
	certificate: ["##############", "#oooooooooooo#", "#oo########oo#", "#oooooooooooo#", "#oo#####ooooo#", "#ooooooo####o#", "#oo###o#oooo##", "#oooooo#oooo##", "########oooo#.", ".........####.", "........##.##.", "........#...#."],
	bars: ["#............", "#.........##.", "#.........##.", "#.....##..##.", "#.....##..##.", "#.....##..##.", "#.##..##..##.", "#.##..##..##.", "#.##..##..##.", "#############"],
	mic: ["...###...", "..#ooo#..", "..#ooo#..", "..#ooo#..", "..#ooo#..", "#.#ooo#.#", "#.#ooo#.#", "#..###..#", ".#.....#.", "..#####..", "....#....", "....#....", "..#####.."],
	picture: ["##############", "#oooooooooooo#", "#oo##oooooooo#", "#oo##oooooooo#", "#oooooooo#ooo#", "#oooo#oo###oo#", "#ooo###o####o#", "#oo###########", "##############"],
	lock: ["...#####...", "..#.....#..", "..#.....#..", "..#.....#..", "###########", "#ooooooooo#", "#ooo###ooo#", "#ooo###ooo#", "#oooo#oooo#", "#oooo#oooo#", "#ooooooooo#", "###########"],
	blocked: ["....#####....", "..##ooooo##..", ".#oooooo###..", ".#ooooo###o#.", "#ooooo###ooo#", "#oooo###oooo#", "#ooo###ooooo#", "#oo###oooooo#", ".####oooooo#.", ".###ooooooo#.", "..##ooooo##..", "....#####...."],
	line: ["#..........##", "#.........##.", "#........##..", "#.......##...", "#......##....", "#.....##.....", "#....##......", "#...##.......", "#..##........", "#.##.........", "#############"],
	qr: ["#####.#.#####", "#ooo#..##ooo#", "#o#o#.#.#o#o#", "#ooo#.#.#ooo#", "#####.#.#####", "......##.....", "#.##.#.##.#.#", ".#..##..#.##.", "#####..#.##.#", "#ooo#.#.##..#", "#o#o#.##..##.", "#ooo#..#.#.##", "#####.#.##..#"],
	bot: ["......#......", "......#......", ".###########.", ".#ooooooooo#.", "##o##ooo##o##", "##o##ooo##o##", ".#ooooooooo#.", ".#oo#####oo#.", ".#ooooooooo#.", ".###########.", "...#.....#..."],
	snake: ["........####..", ".......#oo#o##", "####...#oooo#.", "#oo#...#oo##..", "#oo#####oo#...", "#ooooooooo#...", ".#########...."],
	page: ["#############", "#o#o#ooooooo#", "#############", "#ooooooooooo#", "#o####oo###o#", "#oooooo#ooo##", "#o###oo#ooo##", "#oooooo####o#", "#############"],
	rocket: [".....#.....", "....#o#....", "...#ooo#...", "...#ooo#...", "..#o###o#..", "..#o#o#o#..", "..#o###o#..", "..#ooooo#..", ".##ooooo##.", "#o#ooooo#o#", "#o#ooooo#o#", "###ooooo###", "...#####...", "...ccccc...", "....ccc....", ".....c....."],
	film: ["##############", "#o#oooooooo#o#", "###o#oooooo###", "#o#o###oooo#o#", "###o#####oo###", "#o#o#####oo#o#", "###o###oooo###", "#o#o#oooooo#o#", "###oooooooo###", "#o#oooooooo#o#", "##############"],
	pen: [".........##.", "........#oo#", ".......#ooo#", "......#ooo#.", ".....#ooo#..", "....#ooo#...", "...#ooo#....", "..#ooo#.....", ".#ooo#......", ".#oo#.......", "###.........", "##.........."],
	heart: ["..###...###..", ".#ooo#.#ooo#.", "#ooooo#ooooo#", "#ooooooooooo#", "#ooooooooooo#", ".#ooooooooo#.", "..#ooooooo#..", "...#ooooo#...", "....#ooo#....", ".....#o#.....", "......#......"],
	chat: [".###########.", "#ooooooooooo#", "#ooooooooooo#", "#oo##o##o##o#", "#oo##o##o##o#", "#ooooooooooo#", ".####o######.", "....#o#......", "....##......."],
	trophy: ["..#########..", "###ooooooo###", "#.#ooo#ooo#.#", "#.#oo##ooo#.#", ".##ooo#ooo##.", "..#ooo#ooo#..", "..#ooooooo#..", "...#ooooo#...", "....#####....", "......#......", "......#......", "....#####....", "...#######..."],
	database: ["..########..", ".#oooooooo#.", "#oooooooooo#", "##oooooooo##", "#o########o#", "#oooooooooo#", "##oooooooo##", "#o########o#", "#oooooooooo#", ".#oooooooo#.", "..########.."],
	code: ["...#.......#...", "..#.....#...#..", ".#......#....#.", "#......#......#", "#......#......#", "#......#......#", ".#....#......#.", "..#...#.....#..", "...#.......#..."],
	star: ["......#......", ".#....#....#.", "..#...#...#..", "...#..#..#...", "....#.#.#....", ".....###.....", "#############", ".....###.....", "....#.#.#....", "...#..#..#...", "..#...#...#..", ".#....#....#.", "......#......"],
	arrow: ["............#", "...........#.", "#.........#..", "#........#...", "#.......#....", "#......#.....", "#.....#......", "#....#.......", "#...#........", "#..#.........", "#.#..........", "##...........", "##########..."],
	github: [".############.", "#cccccccccccc#", "#ccoccccccocc#", "#ccoooooooocc#", "#cooooooooooc#", "#cooccooccooc#", "#cooccooccooc#", "#cooooooooooc#", "#ccoooooooocc#", "#ccccoooocccc#", "#ccccoooocccc#", "#cccccccccccc#", ".############."],
	linkedin: [".############.", "#cccccccccccc#", "#cooccccccccc#", "#cooccccccccc#", "#cccccccccccc#", "#coocoooooocc#", "#coocooccoocc#", "#coocooccoocc#", "#coocooccoocc#", "#coocooccoocc#", "#cccccccccccc#", ".############."],
	instagram: [".############.", "#cccccccccccc#", "#ccccccccccoc#", "#cccc####cccc#", "#ccc#cccc#ccc#", "#cc#cccccc#cc#", "#cc#cccccc#cc#", "#cc#cccccc#cc#", "#ccc#cccc#ccc#", "#cccc####cccc#", "#cccccccccccc#", ".############."],
	mail: [".############.", "##cccccccccc##", "#c#cccccccc#c#", "#cc#cccccc#cc#", "#ccc#cccc#ccc#", "#cccc####cccc#", "#cccccccccccc#", "#cccccccccccc#", "#cccccccccccc#", ".############."],
} as const;

export type ArtName = keyof typeof ART;

const FILL = { "#": "currentColor", o: "var(--px-paper, #fff)", c: "var(--px-tile, transparent)" };

const paths = Object.fromEntries(
	Object.entries(ART).map(([name, rows]) => {
		const d: Record<string, string> = { c: "", o: "", "#": "" };
		(rows as readonly string[]).forEach((row, y) => {
			for (const run of row.matchAll(/(#+|o+|c+)/g)) d[run[0][0]] += `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`;
		});
		return [name, { d, w: Math.max(...rows.map((r) => r.length)), h: rows.length }];
	}),
) as Record<ArtName, { d: Record<keyof typeof FILL, string>; w: number; h: number }>;

/** Decorative pixel drawing. `px` is the size of one pixel; leave it out to size with classes. */
export function Pixel({ name, px, tile, className }: { name: ArtName; px?: number; tile?: string; className?: string }) {
	const { d, w, h } = paths[name];
	return (
		<svg
			aria-hidden
			viewBox={`0 0 ${w} ${h}`}
			shapeRendering="crispEdges"
			className={cn("block", className)}
			style={{ ...(px && { width: w * px, height: h * px }), ...(tile && { "--px-tile": tile }) } as CSSProperties}
		>
			{(Object.keys(FILL) as (keyof typeof FILL)[]).map((k) => d[k] && <path key={k} d={d[k]} fill={FILL[k]} />)}
		</svg>
	);
}
