import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustRow } from "@/components/home/TrustRow";
import { LineUp } from "@/components/home/LineUp";
import { AfterAccident } from "@/components/home/AfterAccident";
import { RepairStepper } from "@/components/home/RepairStepper";
import { SignatureChapter } from "@/components/home/SignatureChapter";
import { ShopGrid } from "@/components/home/ShopGrid";
import { OurWork } from "@/components/home/OurWork";
import { Credentials } from "@/components/home/Credentials";
import { Story } from "@/components/home/Story";
import { Reviews } from "@/components/home/Reviews";
import { FaqTabs } from "@/components/home/FaqTabs";
import { ClosingAction } from "@/components/home/ClosingAction";
import { FootnoteList } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = buildMetadata("home");

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustRow />
      <LineUp />
      <AfterAccident />
      <RepairStepper />
      <SignatureChapter />
      <ShopGrid />
      <OurWork />
      <Credentials />
      <Story />
      <Reviews />
      <FaqTabs />
      <ClosingAction />

      <div className="bg-bg px-4 pb-20 sm:px-6 lg:px-10">
        <div className="mx-auto w-full max-w-[1280px] border-t border-hairline pt-4">
          <FootnoteList notes={homeFootnotes} />
        </div>
      </div>

      <JsonLd data={faqSchema()} />
    </>
  );
}
