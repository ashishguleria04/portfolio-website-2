import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const button = "frame-sm inline-flex h-9 items-center justify-center gap-2 px-4 text-[15px] font-medium transition-transform duration-150 hover:-translate-y-0.5 hover:-rotate-[0.6deg] active:translate-y-px max-md:h-11";
const variants = {
	primary: "bg-primary text-primary-foreground tint",
	plain: "bg-background text-foreground hover:bg-secondary",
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
		<nav aria-label={label} className="flex shrink-0 gap-1 overflow-auto border-ink/40 bg-sidebar p-2.5 max-md:border-b md:w-48 md:flex-col md:border-r">
			{items.map(({ id, note }) => (
				<button
					key={id}
					type="button"
					aria-current={id === value ? "true" : undefined}
					onClick={() => onChange(id)}
					className={cn("flex shrink-0 items-center justify-between gap-3 px-3 py-1.5 text-left text-base max-md:py-2", id === value ? "tint bg-primary font-medium text-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent")}
				>
					{id}
					{note != null && <span className="text-sm italic tabular-nums">{note}</span>}
				</button>
			))}
		</nav>
	);
}

/** Bodoni's plus sign is a hairline, so borrow the text face's. */
export function Figure({ value }: { value: string }) {
	return <>{value.replace("+", "")}{value.includes("+") && <span className="font-sans">+</span>}</>;
}

export function Tag({ children }: { children: ReactNode }) {
	return <li className="border-b border-ink/60 px-1 text-[14.5px] italic">{children}</li>;
}
