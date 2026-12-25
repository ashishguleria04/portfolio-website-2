import { ExternalLink, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { PROJECTS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { AppProps } from "../Desktop";
import { LinkBtn } from "./parts";

const DEMOS = PROJECTS.filter((p) => p.demoUrl);

export function Browser({ target, rev }: AppProps) {
	const [url, setUrl] = useState(target ?? DEMOS[0].demoUrl!);
	const [reload, setReload] = useState(0);
	useEffect(() => {
		if (target) setUrl(target);
	}, [target, rev]);

	return (
		<div className="flex h-full flex-col">
			<div className="flex shrink-0 items-center gap-2 border-b border-border bg-sidebar px-3 py-2">
				<button type="button" aria-label="Reload page" onClick={() => setReload((n) => n + 1)} className="flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-sidebar-accent">
					<RotateCw aria-hidden className="size-4" />
				</button>
				<p className="h-8 min-w-0 flex-1 truncate rounded-md bg-background px-3 text-center text-[13px] leading-8 text-muted-foreground">{new URL(url).host}</p>
				<LinkBtn href={url}><ExternalLink aria-hidden className="size-3.5" /> New tab</LinkBtn>
			</div>
			<nav aria-label="Live demos" className="flex shrink-0 overflow-x-auto border-b border-border bg-sidebar">
				{DEMOS.map((p) => (
					<button key={p.name} type="button" aria-current={p.demoUrl === url ? "page" : undefined} onClick={() => setUrl(p.demoUrl!)} className={cn("min-w-32 flex-1 truncate border-r border-border px-3 py-1.5 text-xs last:border-r-0 max-md:py-2.5", p.demoUrl === url ? "bg-background font-medium" : "text-muted-foreground hover:bg-sidebar-accent")}>
						{p.name}
					</button>
				))}
			</nav>
			<iframe key={url + reload} src={url} title="Live demo" className="min-h-0 flex-1 bg-white" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" />
		</div>
	);
}
