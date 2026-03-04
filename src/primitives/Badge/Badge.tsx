import React from "react";

export type BadgeStatus = "live" | "beta" | "dev";

export interface BadgeProps {
  /** Status determines color scheme */
  status: BadgeStatus;
  /** Override display text (defaults to uppercase status) */
  label?: string;
  className?: string;
}

const statusStyles: Record<BadgeStatus, string> = {
  live: "border-emerald-500/50 text-emerald-400",
  beta: "border-amber-500/50 text-amber-400",
  dev: "border-gray-700 text-gray-500",
};

/** Status badge with color-coded border — LIVE (green), BETA (amber), DEV (gray) */
export const Badge: React.FC<BadgeProps> = ({
  status,
  label,
  className = "",
}) => {
  return (
    <span
      className={`text-[10px] font-mono px-1.5 py-0.5 border ${statusStyles[status]} ${className}`}
    >
      {label ?? status.toUpperCase()}
    </span>
  );
};
