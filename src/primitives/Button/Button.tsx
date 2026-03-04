import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** @default "primary" */
  variant?: "primary" | "secondary";
  /** Renders as `<a>` when provided */
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * Terminal-style button with bracket decoration.
 * Renders as `<a>` when `href` is provided.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  href,
  className = "",
  target,
  rel,
  ...props
}) => {
  const baseStyles =
    "font-mono text-sm tracking-wide transition-colors duration-200 focus:outline-none group inline-flex items-center whitespace-nowrap";

  const variantStyles =
    variant === "primary"
      ? "text-white hover:text-black hover:bg-white"
      : "text-muted hover:text-white";

  const content = (
    <>
      <span className="opacity-50 mr-2">[</span>
      <span className={className}>{children}</span>
      <span className="opacity-50 ml-2">]</span>
    </>
  );

  const combinedClasses = `${baseStyles} ${variantStyles}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses} target={target} rel={rel}>
        {content}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};
