import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const button = "inline-flex h-8 items-center justify-center gap-2 rounded-md px-3.5 text-[13px] font-medium transition-[filter,background-color] active:brightness-90 max-md:h-10";
const variants = {
	primary: "bg-primary text-primary-foreground hover:brightness-110",
	plain: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
};

export function Btn({ variant = "plain", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
	return <button type="button" className={cn(button, variants[variant], className)} {...props} />;
}

export function LinkBtn({ href, variant = "plain", children }: { href: string; variant?: keyof typeof variants; children: ReactNode }) {
	return <a href={href} target="_blank" rel="noopener noreferrer" className={cn(button, variants[variant])}>{children}</a>;
}

/** Source list on desktop; a horizontally scrolling strip on phones. */
export function Sidebar({ label, items, value, onChange }: { label: string; items: { id: string; note?: ReactNode }[]; value: string; onChange: (id: string) => void }) {
	return (
		<nav aria-label={label} className="flex shrink-0 gap-1 overflow-auto border-border bg-sidebar p-2 max-md:border-b md:w-48 md:flex-col md:border-r">
			{items.map(({ id, note }) => (
				<button
					key={id}
					type="button"
					aria-current={id === value ? "true" : undefined}
					onClick={() => onChange(id)}
					className={cn("flex shrink-0 items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-left text-[13px] max-md:py-2", id === value ? "bg-primary text-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent")}
				>
					{id}
					{note != null && <span className="text-xs tabular-nums opacity-75">{note}</span>}
				</button>
			))}
		</nav>
	);
}

export function Tag({ children }: { children: ReactNode }) {
	return <li className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{children}</li>;
}
