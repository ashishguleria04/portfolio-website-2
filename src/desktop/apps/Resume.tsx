import { Download, ExternalLink } from "lucide-react";
import { RESUME } from "@/data/portfolio";
import { LinkBtn } from "./parts";

export function Resume() {
	return (
		<div className="flex h-full flex-col">
			<div className="flex shrink-0 items-center gap-2 border-b border-ink/40 bg-sidebar px-3 py-2">
				<p className="mr-auto truncate text-[15px] text-muted-foreground">Ashish Guleria Resume.pdf</p>
				<LinkBtn href={RESUME.view}><ExternalLink aria-hidden className="size-3.5" /> Open</LinkBtn>
				<LinkBtn href={RESUME.download} variant="primary"><Download aria-hidden className="size-3.5" /> Download</LinkBtn>
			</div>
			<iframe src={RESUME.embed} title="Ashish Guleria's resume" className="min-h-0 flex-1 bg-muted" />
		</div>
	);
}
