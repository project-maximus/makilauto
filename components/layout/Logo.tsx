import Image from "next/image";
import Link from "next/link";
import logo from "@/public/makil-auto-logo.png";
import { site } from "@/lib/site";

/**
 * The supplied logo file, used as is — never recoloured or redrawn.
 * Part of the mark is black, so in dark mode it sits on a light plate
 * rather than being filtered. See TODO.md: a light-on-dark lockup is wanted.
 */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center rounded-[10px] dark:bg-white dark:px-2.5 dark:py-1.5 ${className}`}
      aria-label={`${site.name} — home`}
    >
      <Image
        src={logo}
        alt={`${site.name}, auto repair service`}
        priority={priority}
        sizes="(max-width: 768px) 150px, 190px"
        className="h-auto w-[150px] md:w-[190px]"
      />
    </Link>
  );
}
