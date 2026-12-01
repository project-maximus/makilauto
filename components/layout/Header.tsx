"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { PhoneIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/lib/site";
import { serviceHubs } from "@/content/services";

/** The five words that sit in the bar itself. */
const primary = [
  { href: "/collision", label: "Collision" },
  { href: "/mechanical", label: "Mechanical" },
  { href: "/calibration", label: "Calibration" },
  { href: "/after-an-accident", label: "After an accident" },
  { href: "/about", label: "About" },
];

/** Everything else lives in the panel behind the menu button. */
const secondary = [
  { href: "/after-an-accident", label: "After an accident" },
  { href: "/our-work", label: "Our work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact and directions" },
];

const BAR = "flex items-center rounded-[4px] bg-surface h-[64px] lg:h-[88px]";

/**
 * Two floating bars that ride over the page, split by a seam with the one
 * accent mark in it. The left bar carries the mark and the five words; the
 * right one the action, the phone and the menu button. Both are solid surface,
 * so they stay legible over the hero photograph and over any section below.
 *
 * The header is fixed, so a page without a full-bleed hero needs its own top
 * padding (see app/not-found.tsx).
 */
export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the panel, as it should for anything modal.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative mx-auto flex w-full max-w-[1480px] items-stretch">
        {/* Left bar: the mark, then the five words */}
        <div className={`${BAR} min-w-0 flex-1 gap-4 px-4 lg:px-7`}>
          <Logo priority />
          <nav aria-label="Main" className="hidden min-w-0 flex-1 lg:block">
            <ul className="flex items-center justify-center gap-6 xl:gap-10">
              {primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mk-underline inline-flex min-h-[44px] items-center whitespace-nowrap text-[0.75rem] font-medium uppercase tracking-[0.1em] text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* The seam: a hairline through the gap, crossed by the one accent mark */}
        <div aria-hidden className="relative hidden w-[3px] shrink-0 lg:block">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink" />
          <span className="absolute left-1/2 top-1/2 h-[2px] w-4 -translate-x-1/2 -translate-y-1/2 bg-accent" />
        </div>

        {/* Right bar: the action, the phone, the menu */}
        <div className={`${BAR} shrink-0 gap-2 px-3 lg:gap-5 lg:px-6`}>
          <Link
            href="/get-an-estimate"
            className="hidden min-h-[44px] items-center whitespace-nowrap text-[0.75rem] font-medium uppercase tracking-[0.1em] text-ink lg:inline-flex"
          >
            <span className="mk-underline">Get an estimate</span>
          </Link>

          <a
            href={`tel:${site.phone.primaryHref}`}
            aria-label={`Call ${site.phone.primaryDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-ink"
          >
            <PhoneIcon className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] bg-surface-2 text-ink transition-colors hover:bg-hairline"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="flex w-[18px] flex-col gap-[5px]">
              <span className="block h-px w-full bg-ink" />
              <span className="block h-px w-full bg-ink" />
            </span>
          </button>
        </div>

      </div>

      {open && <MenuPanel onClose={() => setOpen(false)} />}
    </header>
  );
}

function MenuPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="site-menu"
      className="mx-auto mt-2 max-h-[calc(100svh-6rem)] w-full max-w-[1480px] overflow-y-auto rounded-[4px] bg-surface p-5 sm:p-8 lg:p-10"
    >
      <div className="flex items-start justify-between gap-6">
        <Logo />
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-surface-2 text-ink transition-colors hover:bg-hairline"
          aria-label="Close menu"
        >
          <span aria-hidden className="text-lg leading-none">
            ✕
          </span>
        </button>
      </div>

      {/* Everything that is not one of the five words in the bar */}
      <nav aria-label="All pages" className="mt-8 lg:mt-12">
        <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:max-w-[56ch]">
          {secondary.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onClose}
                className="mk-underline inline-flex min-h-[48px] items-center text-[1.375rem] text-ink lg:text-[1.75rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* The three doors, plus the one action */}
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {serviceHubs.map((hub) => (
          <Link
            key={hub.slug}
            href={`/${hub.slug}`}
            onClick={onClose}
            className="group block"
          >
            <span className="mk-label mb-2 block text-ink">{hub.name}</span>
            <Photo caption={hub.photoAlt} ratio="16 / 10" />
          </Link>
        ))}

        <div className="flex flex-col justify-between rounded-[var(--radius-inner)] bg-accent p-6 text-on-accent lg:col-span-3">
          <p className="max-w-[46ch] text-[1.125rem] leading-snug">
            Send photos of the damage and we will come back with a figure.
            Estimates are free.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/get-an-estimate"
              onClick={onClose}
              className="inline-flex min-h-[48px] items-center rounded-full border border-current px-6 text-[0.9375rem] font-medium"
            >
              Get an estimate
            </Link>
            <a
              href={`tel:${site.phone.primaryHref}`}
              className="tnum inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-current px-6 text-[0.9375rem] font-medium"
            >
              <PhoneIcon />
              {site.phone.primaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
