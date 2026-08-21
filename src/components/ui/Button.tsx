import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const base = `
    inline-flex
    min-w-[190px]
    min-h-[44px]
    items-center
    justify-center
    whitespace-nowrap

    rounded-2xl

    px-8
    py-3

    text-base
    font-semibold
    tracking-wide

    transition-all
    duration-300

    shadow-lg

    hover:-translate-y-1
    hover:scale-[1.02]
    hover:shadow-xl

    active:scale-95
  `;

  const isSecondary = variant === "secondary";

  const classes = `
    ${base}
    ${className}
  `;

  const style = isSecondary
    ? {
        border: "2px solid var(--primary)",
        backgroundColor: "transparent",
        color: "var(--foreground)",
      }
    : {
        backgroundColor: "var(--primary)",
        color: "#ffffff",
      };

  const content = (
    <span
      className="
        transition-colors
        duration-300
      "
    >
      {children}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        style={style}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      style={style}
    >
      {content}
    </button>
  );
}