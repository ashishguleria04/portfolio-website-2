import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metric } from "@/data/portfolio";

interface ProjectCardProps {
  title: string;
  description?: string;
  tags?: string[];
  href?: string;
  demoUrl?: string;
  metrics?: Metric[];
  compact?: boolean;
}

export const ProjectCard = ({
  title,
  description,
  tags = [],
  href,
  demoUrl,
  metrics = [],
  compact = false,
}: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4, rotateX: 0.5, rotateY: -1 }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{ perspective: 1000 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-card/60 shadow-elevated transition-[box-shadow,border-color] duration-300 [transform-style:preserve-3d] hover:border-primary/30 hover:shadow-glow",
        compact ? "p-4" : "p-5"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className={cn("font-display font-semibold leading-tight tracking-tight", compact ? "text-base" : "text-lg")}>
          {title}
        </h3>
        <div className="flex shrink-0 items-center gap-1">
          {demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} – live demo`}
              title="Live demo"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ExternalLink className="size-4" />
            </a>
          ) : null}
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} – view source on GitHub`}
              title="View source"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github className="size-4" />
            </a>
          ) : null}
        </div>
      </div>

      {description ? (
        <p className={cn("mt-2 text-muted-foreground", compact ? "text-sm line-clamp-2" : "text-sm leading-relaxed")}>
          {description}
        </p>
      ) : null}

      {!compact && metrics.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-y border-border/60 py-3">
          {metrics.map((m) => (
            <div key={m.label}>
              <span className="font-mono text-base font-semibold text-foreground">{m.value}</span>
              <span className="ml-1.5 text-xs text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
      ) : null}

      {tags.length > 0 ? (
        <div className={cn("flex flex-wrap gap-1.5", compact ? "mt-3" : "mt-auto pt-4")}>
          {tags.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-md font-mono text-[11px] font-normal">
              {t}
            </Badge>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
};
