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
      <span className="text-muted-foreground transition-colors group-hover:text-primary">
        {icon}
      </span>
      <span className="font-medium text-foreground">{name}</span>
    </motion.div>
  );
};
