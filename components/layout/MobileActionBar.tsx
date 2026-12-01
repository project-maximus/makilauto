import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, EstimateIcon, DirectionsIcon } from "@/components/ui/icons";

/** Call · Estimate · Directions, always within reach on a phone. */
export function MobileActionBar() {
  const item =
    "flex min-h-[58px] flex-1 flex-col items-center justify-center gap-1 text-[0.75rem] font-medium";

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="flex">
        <a href={`tel:${site.phone.primaryHref}`} className={`${item} text-ink`}>
          <PhoneIcon className="h-[18px] w-[18px]" />
          Call
        </a>
        <Link
          href="/get-an-estimate"
          className={`${item} border-x border-hairline bg-accent text-on-accent`}
        >
          <EstimateIcon className="h-[18px] w-[18px]" />
          Estimate
        </Link>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className={`${item} text-ink`}
        >
          <DirectionsIcon className="h-[18px] w-[18px]" />
          Directions
        </a>
      </div>
    </nav>
  );
}
