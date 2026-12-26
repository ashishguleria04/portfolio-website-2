import { CSSProperties, FocusEvent, useRef } from "react";
import { PROJECTS } from "@/data/portfolio";
import { A, clamp, Label, useScroll } from "./bits";
import { Cover } from "./Cover";

const MORE = PROJECTS.filter((p) => !p.featured && !p.small);
const STEP = 0.3; // viewport heights of scrolling per project
/** Rests fully open or closed for a stretch either side of each project. */
const ease = (v: number) => {
	const t = clamp((v - 0.25) / 0.5, 0, 1);
	return t * t * (3 - 2 * t);
};

/** A pinned list: scrolling opens one project's cover while the previous one closes. */
export function MoreProjects() {
	const wrap = useRef<HTMLDivElement>(null);
	const list = useRef<HTMLUListElement>(null);

	useScroll(() => {
		const w = wrap.current;
		const l = list.current;
		if (!w || !l) return;
		const vh = window.innerHeight;
		const cover = Math.min(window.innerWidth * 0.86, 600, vh * 0.66) * (2 / 3);
		const p = clamp(-w.getBoundingClientRect().top / (vh * STEP), 0, MORE.length - 1);
		const centers: number[] = [];
		let y = 0;
		l.style.setProperty("--cover-h", `${cover}px`);
		(Array.from(l.children) as HTMLElement[]).forEach((li, i) => {
			const t = ease(Math.max(0, 1 - Math.abs(i - p)));
			const h = (li.querySelector(".more-name") as HTMLElement).offsetHeight + t * cover;
			li.style.setProperty("--t", t.toFixed(3));
			centers.push(y + h / 2);
			y += h;
		});
		const a = Math.floor(p);
		const b = Math.min(a + 1, MORE.length - 1);
		l.style.transform = `translate3d(0, ${vh / 2 + 30 - (centers[a] + (centers[b] - centers[a]) * (p - a))}px, 0)`;
	});

	const onFocus = (e: FocusEvent, i: number) => {
		if (!e.target.matches(":focus-visible")) return;
		window.scrollTo({ top: wrap.current!.getBoundingClientRect().top + window.scrollY + i * window.innerHeight * STEP });
	};

	return (
		<section aria-label="More projects" className="pt-28 md:pt-40">
			<Label className="text-center">More projects</Label>
			<div ref={wrap} style={{ height: `${100 + (MORE.length - 1) * STEP * 100}vh` }}>
				<div className="sticky top-0 h-screen overflow-hidden">
					<ul ref={list} className="more">
						{MORE.map((p, i) => {
							const href = p.demoUrl ?? p.url;
							const body = (
								<>
									<span className="more-cover"><Cover name={p.name} /></span>
									<span className="more-name" style={{ "--len": p.name.length } as CSSProperties}>{p.name}</span>
								</>
							);
							return (
								<li key={p.name} onFocus={(e) => onFocus(e, i)}>
									{href ? <A href={href}>{body}</A> : <span className="more-item">{body}</span>}
								</li>
							);
						})}
					</ul>
				</div>
			</div>
		</section>
	);
}
