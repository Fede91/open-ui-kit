import React, { type ReactNode } from "react";

export interface FooterLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface FooterProps {
  /** Logo text or element */
  logo?: ReactNode;
  /** Copyright line */
  copyright?: string;
  /** Footer links (renders as button if onClick, anchor if href) */
  links?: FooterLink[];
  className?: string;
}

/** Minimal footer with logo, copyright, and links */
export const Footer: React.FC<FooterProps> = ({
  logo = "OPEN/",
  copyright = `\u00A9 ${new Date().getFullYear()} Open Indie Builder.`,
  links = [],
  className = "",
}) => {
  return (
    <footer
      className={`max-w-[800px] mx-auto px-6 py-24 border-t border-white/5 mt-12 ${className}`}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h4 className="font-mono text-sm tracking-widest text-white mb-2">
            {logo}
          </h4>
          <p className="text-xs text-dim">{copyright}</p>
        </div>

        {links.length > 0 && (
          <div className="flex gap-6 text-xs text-dim">
            {links.map((link) =>
              link.onClick ? (
                <button
                  key={link.label}
                  onClick={link.onClick}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ),
            )}
          </div>
        )}
      </div>
    </footer>
  );
};
