import React, { type ReactNode } from "react";
import { motion } from "framer-motion";

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Animation delay in seconds @default 0 */
  delay?: number;
}

/** Animated content section with max-width container and scroll-triggered fade-in */
export const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  id,
  delay = 0,
}) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={`max-w-[800px] mx-auto px-6 py-24 md:py-32 ${className}`}
    >
      {children}
    </motion.section>
  );
};
