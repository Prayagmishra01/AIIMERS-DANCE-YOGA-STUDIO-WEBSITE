import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-gold-500 to-gold-400 text-maroon-950 shadow-md shadow-maroon-900/10 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-maroon-900/15",
  secondary:
    "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
  ghost:
    "border border-maroon/15 bg-white/70 text-maroon-900 backdrop-blur-sm hover:border-gold-500/40 hover:bg-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function ButtonNative({
  type = "button",
  children,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
