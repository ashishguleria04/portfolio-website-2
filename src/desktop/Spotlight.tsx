import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ExternalLink } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { PROJECTS, SKILL_CATEGORIES, SOCIALS } from "@/data/portfolio";
import { AppIcon, FolderIcon } from "./AppIcon";
import { fun } from "./fun";
import { openLink } from "./MenuBar";
import { APP_IDS, APPS, useWindowActions } from "./windows";

/** Plain word matching. cmdk's default fuzzy score ranks scattered letters above real hits. */
const match = (value: string, search: string, keywords: string[] = []) => {
	const q = search.trim().toLowerCase();
	const name = value.toLowerCase();
	if (name.startsWith(q)) return 1;
	if (name.split(/\W+/).some((w) => w.startsWith(q))) return 0.8;
	if (name.includes(q)) return 0.5;
	return keywords.some((k) => k.toLowerCase().includes(q)) ? 0.3 : 0;
};

export function Spotlight({ open: isOpen, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
	const { open } = useWindowActions();
	const run = (fn: () => void) => () => {
		onOpenChange(false);
		fn();
	};
	return (
		<DialogPrimitive.Root open={isOpen} onOpenChange={onOpenChange}>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-desk/70" />
				<DialogPrimitive.Content className="sheet !fixed left-1/2 top-[18%] z-50 w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 outline-none [--d:11px]">
					<DialogPrimitive.Title className="sr-only">Search</DialogPrimitive.Title>
					<DialogPrimitive.Description className="sr-only">Search apps, projects, skills and links</DialogPrimitive.Description>
					<Command filter={match} className="bg-transparent text-current [&_[cmdk-group-heading]]:text-current [&_[cmdk-group-heading]]:text-[15px] [&_[cmdk-group-heading]]:italic [&_[cmdk-group-heading]]:opacity-70 [&_[cmdk-input-wrapper]]:border-ink/50 [&_[cmdk-item]]:rounded-none [&_[cmdk-item]]:text-base">
						<CommandInput placeholder="Search projects, skills, links" className="h-14 text-xl focus-visible:ring-0 placeholder:text-current placeholder:opacity-60" />
						<CommandList className="max-h-[44vh]">
							<CommandEmpty>No matches. Try a project, a language, or “contact”.</CommandEmpty>
							<CommandGroup heading="Apps">
								{APP_IDS.map((id) => (
									<CommandItem key={id} value={APPS[id].title} onSelect={run(() => open(id))} className="gap-3">
										<span className="size-6"><AppIcon id={id} /></span>
										{APPS[id].title}
									</CommandItem>
								))}
							</CommandGroup>
							<CommandGroup heading="Bad ideas">
								<CommandItem value="Flip-book mode" keywords={["party", "animate"]} onSelect={run(fun.party)}>Flip-book mode</CommandItem>
								<CommandItem value="Empty the sharpener" keywords={["confetti", "shavings"]} onSelect={run(fun.confetti)}>Empty the sharpener</CommandItem>
							</CommandGroup>
							<CommandGroup heading="Projects">
								{PROJECTS.map((p) => (
									<CommandItem key={p.name} value={p.name} keywords={p.tags} onSelect={run(() => open("projects", p.name))} className="gap-3">
										<FolderIcon project={p} className="w-6" />
										{p.name}
									</CommandItem>
								))}
							</CommandGroup>
							<CommandGroup heading="Skills">
								{SKILL_CATEGORIES.flatMap((c) => c.skills).map((s) => (
									<CommandItem key={s.name} value={`${s.name} skill`} onSelect={run(() => open("skills", s.name))} className="gap-3">
										<span className="flex w-6 justify-center"><s.icon aria-hidden className="size-4" /></span>
										{s.name}
									</CommandItem>
								))}
							</CommandGroup>
							<CommandGroup heading="Links">
								{SOCIALS.map((s) => (
									<CommandItem key={s.label} value={s.label} onSelect={run(() => openLink(s.href))} className="gap-3">
										<span className="flex w-6 justify-center"><s.icon aria-hidden className="size-4" /></span>
										{s.label}
										<ExternalLink aria-hidden className="ml-auto size-3.5 opacity-60" />
									</CommandItem>
								))}
							</CommandGroup>
						</CommandList>
					</Command>
				</DialogPrimitive.Content>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}
