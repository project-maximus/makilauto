/**
 * Single source of truth for name, address and phone (NAP).
 * These values appear identically on every page and in the schema markup.
 * Anything marked TBC is unconfirmed — see TODO.md before launch.
 */

export const site = {
  name: "Makil Auto",
  legalName: "Makil Auto Repair and Body Works",
  /** Set NEXT_PUBLIC_SITE_URL in the environment for canonicals and sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.makilauto.com",
  tagline:
    "Collision work, mechanical repairs and camera calibration at Markham and Finch.",

  address: {
    street: "2305 Markham Rd",
    /** TBC: listings disagree between Unit 10 and Unit 14. */
    unit: "Unit 14 [TBC]",
    locality: "Scarborough",
    region: "ON",
    postalCode: "M1B 2W3",
    country: "CA",
    crossStreets: "Markham and Finch",
  },

  phone: {
    /** TBC: confirm which line is the one to publish. */
    primaryDisplay: "416 618 5963",
    primaryHref: "+14166185963",
    /** TBC: a second line appears in some listings. */
    secondaryDisplay: "647 923 4536 [TBC]",
    secondaryHref: "+16479234536",
  },

  /** TBC: no confirmed public address yet. */
  email: null as string | null,

  /** TBC: hours taken from a third-party listing, not from the client. */
  hours: [
    { day: "Monday", short: "Mon", opens: "09:00", closes: "19:00" },
    { day: "Tuesday", short: "Tue", opens: "09:00", closes: "19:00" },
    { day: "Wednesday", short: "Wed", opens: "09:00", closes: "19:00" },
    { day: "Thursday", short: "Thu", opens: "09:00", closes: "19:00" },
    { day: "Friday", short: "Fri", opens: "09:00", closes: "19:00" },
    { day: "Saturday", short: "Sat", opens: "09:00", closes: "17:00" },
    { day: "Sunday", short: "Sun", opens: null, closes: null },
  ],
  hoursSummary: "Mon to Fri 9 to 7 · Sat 9 to 5 · Sun closed",

  /** TBC: geo coordinates must be read off the confirmed unit number. */
  geo: { latitude: 43.8166, longitude: -79.2259, confirmed: false },

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=2305+Markham+Rd+Scarborough+ON+M1B+2W3",

  /** TBC: Google Business Profile would not load during research. */
  rating: null as { value: number; count: number } | null,

  /** TBC: confirm live profile URLs before publishing sameAs. */
  sameAs: [] as string[],

  experienceYears: "20+",
  makes: "North American, Asian and European",
} as const;

export type Weekday = (typeof site.hours)[number];

/** Returns today's hours and whether the shop is open right now, in Toronto time. */
export function openState(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Monday";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const minutes = hour * 60 + minute;

  const today = site.hours.find((h) => h.day === weekday) ?? site.hours[0];
  if (!today.opens || !today.closes) {
    return { open: false, today, label: "Closed today" };
  }

  const toMinutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };
  const open = minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes);
  const closeLabel = `${Number(today.closes.slice(0, 2)) % 12 || 12}`;

  return {
    open,
    today,
    label: open ? `Open till ${closeLabel}` : `Closed · opens ${today.short} 9`,
  };
}
