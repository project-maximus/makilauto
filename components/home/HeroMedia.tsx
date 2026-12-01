import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/**
 * The hero's moving image, with a still fallback.
 *
 * Drop either file into `public/media/` and it is picked up on the next build
 * — no code change needed:
 *
 *   public/media/hero.jpg   still image (also the video's poster frame)
 *   public/media/hero.mp4   footage; the still is used where motion is off
 *
 * Until a real photograph of this shop exists, a labelled grey frame is shown
 * instead, so nothing on the page can be mistaken for finished artwork.
 */
const MEDIA_DIR = path.join(process.cwd(), "public", "media");

function findFile(names: string[]) {
  for (const name of names) {
    try {
      if (fs.existsSync(path.join(MEDIA_DIR, name))) return `/media/${name}`;
    } catch {
      /* unreadable directory — fall through to the placeholder */
    }
  }
  return null;
}

export const HERO_ALT =
  "The Makil Auto shop floor: the alignment rack, calibration targets and a vehicle on the hoist";

export function HeroMedia() {
  const still = findFile(["hero.jpg", "hero.jpeg", "hero.png", "hero.webp", "hero.avif"]);
  const video = findFile(["hero.mp4", "hero.webm"]);

  if (video) {
    return (
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster={still ?? undefined}
        aria-label={HERO_ALT}
      >
        <source src={video} type={video.endsWith(".webm") ? "video/webm" : "video/mp4"} />
      </video>
    );
  }

  if (still) {
    return (
      <Image
        src={still}
        alt={HERO_ALT}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
    );
  }

  return (
    // Labelled placeholder. Sits clear of the header bars and the headline.
    <div className="mk-photo h-full w-full px-5 pt-32 sm:px-8 lg:px-12">
      <span className="block max-w-[40ch] text-[0.8125rem] leading-snug text-[color:var(--mk-placeholder-ink)]">
        Photo: the shop floor — alignment rack, calibration targets, a vehicle on
        the hoist.
      </span>
    </div>
  );
}
