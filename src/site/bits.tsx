import { CSSProperties, Fragment, ReactNode, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Runs `fn` now and on every scroll and resize. */
export function useScroll(fn: () => void) {
	const latest = useRef(fn);
	latest.current = fn;
	useEffect(() => {
		const run = () => latest.current();
		run();
		document.fonts.ready.then(run);
		window.addEventListener("scroll", run, { passive: true });
		window.addEventListener("resize", run);
		return () => {
			window.removeEventListener("scroll", run);
			window.removeEventListener("resize", run);
		};
	}, []);
}

/** Serif text that switches to italic between underscores: "A_sh_ish". Only breaks between words. */
export function Mixed({ children, rise }: { children: string; rise?: boolean }) {
	let i = 0;
	return (
		<>
			<span className="sr-only">{children.replace(/_/g, "")}</span>
			<span aria-hidden>
				{children.split(" ").map((word, w) => (
					<Fragment key={w}>
						{w > 0 && " "}
						<span className="inline-block whitespace-nowrap">
							{word.split("_").map((part, p) => (
								<span key={p} className={p % 2 ? "italic" : undefined}>
									{rise ? [...part].map((ch) => <span key={i} className="rise" style={{ "--i": i++ } as CSSProperties}>{ch}</span>) : part}
								</span>
							))}
						</span>
					</Fragment>
				))}
			</span>
		</>
	);
}

/** Small mono caption in brackets. */
export const Label = ({ children, as: Tag = "h2", className }: { children: ReactNode; as?: "h2" | "p"; className?: string }) => (
	<Tag className={cn("font-mono text-[13px] uppercase leading-none", className)}>( {children} )</Tag>
);

/** Text that rolls up to a copy of itself when its link is hovered. */
export const Roll = ({ children }: { children: string }) => (
	<span className="roll"><span data-text={children}>{children}</span></span>
);

/** Router link for site paths, new-tab anchor for everything else. */
export function A({ href, children, ...rest }: { href: string; children: ReactNode; className?: string; style?: CSSProperties; "aria-label"?: string }) {
	if (href.startsWith("/")) return <Link to={href} {...rest}>{children}</Link>;
	const external = href.startsWith("http");
	return <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest}>{children}</a>;
}

export const Plus = ({ className }: { className?: string }) => <span aria-hidden className={cn("plus", className)} />;

/** Four small cells with a mark in each, used to break up the big grid. */
export const Quad = ({ children, className }: { children: ReactNode; className?: string }) => (
	<div aria-hidden className={cn("quad", className)}>{children}</div>
);

/** Heading block used at the top of the Collection and Contact pages. */
export const GridHero = ({ title, children }: { title: string; children: ReactNode }) => (
	<section className="px-5 pt-24 md:px-7 md:pt-[118px]">
		<div className="relative">
			<div aria-hidden className="cells cells-3">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div>
			<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center [&_a]:pointer-events-auto">
				<h1 className="font-display text-[clamp(64px,11vw,176px)] leading-[0.95] tracking-[-0.03em]"><Mixed rise>{title}</Mixed></h1>
				<div className="mt-3 max-w-[34ch] text-[15px] leading-snug md:text-lg">{children}</div>
			</div>
		</div>
	</section>
);
