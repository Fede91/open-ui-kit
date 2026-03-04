import React, { type ReactNode } from "react";
import { Check } from "lucide-react";

export interface PricingFeature {
  label: string;
}

export interface PricingCardProps {
  /** Card icon */
  icon?: ReactNode;
  /** Plan name */
  title: string;
  /** Subtitle / identifier */
  subtitle?: string;
  /** Corner badge text (e.g. "Coming Soon") */
  badge?: string;
  /** Whether badge uses accent color */
  badgeAccent?: boolean;
  /** Feature list with check marks */
  features?: PricingFeature[];
  /** Price display (e.g. "$0") */
  price?: string;
  /** Price suffix (e.g. "/ forever") */
  priceSuffix?: string;
  /** CTA element */
  action?: ReactNode;
  /** Highlighted card style */
  highlighted?: boolean;
  className?: string;
}

/** Single pricing card with icon, features, and CTA */
export const PricingCard: React.FC<PricingCardProps> = ({
  icon,
  title,
  subtitle,
  badge,
  badgeAccent = false,
  features = [],
  price,
  priceSuffix,
  action,
  highlighted = false,
  className = "",
}) => {
  return (
    <div
      className={`relative p-8 border flex flex-col h-full group ${
        highlighted
          ? "border-white/20 bg-white/[0.02]"
          : "border-white/10 bg-transparent"
      } ${className}`}
    >
      {badge && (
        <div
          className={`absolute top-4 right-4 text-[10px] font-mono border px-2 py-0.5 uppercase tracking-wider ${
            badgeAccent
              ? "border-amber-500/30 text-amber-500/80"
              : "border-white/20 text-muted"
          }`}
        >
          {badge}
        </div>
      )}

      <div className="mb-6 opacity-60 group-hover:opacity-100 transition-opacity">
        {icon && <div className="mb-4">{icon}</div>}
        <h3 className="text-lg font-medium mb-2">{title}</h3>
        {subtitle && <p className="text-sm text-dim font-mono">{subtitle}</p>}
      </div>

      {features.length > 0 && (
        <ul className="space-y-3 mb-8 flex-1 opacity-60 group-hover:opacity-100 transition-opacity">
          {features.map((f) => (
            <li
              key={f.label}
              className="flex items-start gap-3 text-sm text-muted"
            >
              <Check className="w-4 h-4 text-emerald-500 mt-0.5" />
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      )}

      {(price || action) && (
        <div className="mt-auto opacity-60 group-hover:opacity-100 transition-opacity">
          {price && (
            <div className="text-2xl font-light mb-4">
              {price}{" "}
              {priceSuffix && (
                <span className="text-sm text-dim">{priceSuffix}</span>
              )}
            </div>
          )}
          {action}
        </div>
      )}
    </div>
  );
};
