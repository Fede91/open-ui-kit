import React, { useState, useEffect } from "react";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderProps {
  /** Logo text or element */
  logo?: React.ReactNode;
  /** Navigation links (hidden on mobile) */
  nav?: NavItem[];
  className?: string;
}

/** Fixed header with blur-on-scroll effect */
export const Header: React.FC<HeaderProps> = ({
  logo = "OPEN/",
  nav = [],
  className = "",
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-0"
          : "bg-transparent border-transparent py-6"
      } ${className}`}
    >
      <div className="max-w-[800px] mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-sm font-medium tracking-widest hover:text-muted transition-colors"
        >
          {logo}
        </a>
        {nav.length > 0 && (
          <nav className="hidden md:flex gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-mono text-dim hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};
