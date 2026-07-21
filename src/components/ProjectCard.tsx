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

// Brand-aligned gradient palette used to give every project a distinct,
// deterministic cover — no mismatched stock screenshots.
const COVERS = [
  "linear-gradient(135deg, hsl(217 91% 60%), hsl(224 76% 48%))",
  "linear-gradient(135deg, hsl(260 84% 63%), hsl(294 70% 54%))",
  "linear-gradient(135deg, hsl(190 90% 50%), hsl(217 91% 55%))",
  "linear-gradient(135deg, hsl(340 82% 62%), hsl(280 75% 55%))",
  "linear-gradient(135deg, hsl(32 95% 58%), hsl(344 82% 58%))",
  "linear-gradient(135deg, hsl(160 84% 44%), hsl(190 90% 48%))",
];

const coverFor = (str: string) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return COVERS[h % COVERS.length];
};

const initialsFor = (name: string) =>
  name
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export const ProjectCard = ({
  title,
  description,
  tags = [],
  href,
  demoUrl,
  metrics = [],
  compact = false,
}: ProjectCardProps) => {
  const cover = coverFor(title);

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
      {compact ? (
        <div className="-mx-4 -mt-4 mb-3 h-1.5" style={{ backgroundImage: cover }} aria-hidden />
      ) : (
        <div className="relative -mx-5 -mt-5 mb-5 aspect-[16/9] overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
            style={{ backgroundImage: cover }}
          />
          {/* Grid texture */}
          <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:22px_22px]" />
          {/* Bottom scrim for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          <span className="absolute left-4 top-3 font-display text-4xl font-bold text-white/90 drop-shadow">
            {initialsFor(title)}
          </span>
          {tags[0] ? (
            <span className="absolute bottom-3 right-3 rounded-md bg-black/25 px-2 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-sm">
              {tags[0]}
            </span>
          ) : null}
        </div>
      )}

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
