import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SkillBadgeProps {
  name: string;
  icon: ReactNode;
}

export const SkillBadge = ({ name, icon }: SkillBadgeProps) => {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="group flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 text-sm transition-colors hover:border-border hover:bg-background/60"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/60 bg-background/60 text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary">
        {icon}
      </span>
      <span className="font-medium text-foreground">{name}</span>
    </motion.div>
  );
};
