import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "min-h-[44px] px-6 py-3 text-[0.95rem] leading-none transition-colors duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary:
    "border border-ink/30 text-ink hover:border-ink hover:bg-ink/[0.04] dark:hover:bg-ink/[0.07]",
  quiet: "text-ink hover:text-accent px-0 min-h-[44px]",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const external = href.startsWith("tel:") || href.startsWith("http") || href.startsWith("mailto:");

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
