import { useReducedMotion } from "framer-motion";
import { TECH_STACK } from "@/data/portfolio";
import type { Skill } from "@/data/portfolio";

const TechItem = ({ tech }: { tech: Skill }) => (
  <div className="flex shrink-0 items-center gap-2 text-muted-foreground transition-colors duration-300 hover:text-foreground">
    <span className="text-xl [&>svg]:size-5">{tech.icon}</span>
    <span className="font-mono text-sm tracking-tight">{tech.name}</span>
  </div>
);

export const TechMarquee = () => {
  const reduceMotion = useReducedMotion();

  // Reduced motion: render a single, static, centered row (no animation).
  if (reduceMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        {TECH_STACK.map((tech) => (
          <TechItem key={tech.name} tech={tech} />
        ))}
      </div>
    );
  }

  // The list is duplicated so translateX(-50%) loops seamlessly.
  const loop = [...TECH_STACK, ...TECH_STACK];

  return (
    <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max items-center gap-10 pr-10 animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((tech, i) => (
          <TechItem key={`${tech.name}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
};
