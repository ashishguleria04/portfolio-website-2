import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export const SectionHeading = ({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) => {
  const centered = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("mb-12", centered && "text-center", className)}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/70">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-3 leading-relaxed text-muted-foreground", centered && "mx-auto max-w-xl")}>
          {description}
        </p>
      ) : null}
    </motion.header>
  );
};
