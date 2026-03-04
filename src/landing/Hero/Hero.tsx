import React, { type ReactNode } from "react";
import { motion } from "framer-motion";

export interface HeroProps {
  /** Small label above the title */
  tagline?: string;
  /** Main heading — supports JSX for line breaks and styled spans */
  title: ReactNode;
  /** Paragraph(s) below title */
  description?: ReactNode;
  /** CTA buttons/links */
  actions?: ReactNode;
  /** Hidden SEO/AI context */
  seoContext?: ReactNode;
  className?: string;
}

/** Full-height hero section with fade-in animation */
export const Hero: React.FC<HeroProps> = ({
  tagline,
  title,
  description,
  actions,
  seoContext,
  className = "",
}) => {
  return (
    <section
      className={`min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 max-w-[800px] mx-auto ${className}`}
    >
      {seoContext && <div className="sr-only">{seoContext}</div>}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full"
      >
        {tagline && (
          <span className="font-mono text-xs text-accent tracking-[0.2em] mb-8 block">
            {tagline}
          </span>
        )}

        <div className="text-4xl md:text-6xl font-light leading-tight mb-10">
          {title}
        </div>

        {description && (
          <div className="text-lg md:text-xl font-light leading-relaxed max-w-xl mb-12 space-y-8">
            {description}
          </div>
        )}

        {actions && <div className="flex gap-6">{actions}</div>}
      </motion.div>
    </section>
  );
};
