import { SEO } from "@/components/SEO";
import { BLOG_URL, PROJECTS } from "@/data/portfolio";
import { HANDLES } from "@/data/fun";
import { A, GridHero } from "@/site/bits";
import { Cover } from "@/site/Cover";

const small = PROJECTS.filter((p) => p.small).map((p) => ({ name: p.name, title: p.name, desc: p.desc, href: p.url!, tag: p.tags.join(" / ") }));
const [explained, honest] = HANDLES.map((h) => ({ name: h.handle, title: h.handle, desc: h.note, href: h.href, tag: "Instagram" }));
const blog = { name: "Blog", title: "Technical posts and notes", desc: "Longer write-ups live on my Hashnode blog.", href: BLOG_URL, tag: "Notes" };

const ITEMS = [blog, explained, ...small.slice(0, 4), honest, ...small.slice(4)];

export default function Collection() {
	return (
		<>
			<SEO title="Collection | Ashish Guleria" description="Notes, experiments and small builds by Ashish Guleria." />
			<GridHero title="Co_lle_cti_on_"><p>Notes, experiments and the small builds that taught me something.</p></GridHero>
			<ul className="collection">
				{ITEMS.map((x) => (
					<li key={x.name}>
						<A href={x.href} className="block">
							<Cover name={x.name} className="aspect-square" />
							<h2 className="mt-5 break-words text-xl leading-tight">{x.title}</h2>
							<p className="mt-2 text-[15px] leading-snug text-[var(--mute)]">{x.desc}</p>
							<p className="mt-4 border-t border-[var(--line)] pt-4 font-mono text-[13px] uppercase">{x.tag}</p>
						</A>
					</li>
				))}
			</ul>
		</>
	);
}
