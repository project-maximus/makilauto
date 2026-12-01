import type { Footnote } from "./types";

/**
 * Every price and every claim on a page carries a numbered footnote.
 * Numbering is assigned in order of first use by the Footnotes component.
 */
export const homeFootnotes: Footnote[] = [
  {
    id: "experience",
    text: "20+ years is the combined experience of the people working at the shop, as stated by Makil Auto. It is not the age of the business.",
  },
  {
    id: "rating",
    text: "Google rating and review count are still to be pulled from the Makil Auto Business Profile. No rating is shown until it can be verified.",
  },
  {
    id: "hours",
    text: "Hours are taken from a third-party directory listing and are still to be confirmed by the shop. Call before travelling.",
  },
  {
    id: "makes",
    text: "North American, Asian and European makes, as stated by Makil Auto. Specific makes and systems covered for calibration are still to be confirmed.",
  },
  {
    id: "approval",
    text: "Nothing beyond the work you have already approved is carried out without a further call to you.",
  },
  {
    id: "photos",
    text: "Photographs on this page are neutral placeholders. They will be replaced with photographs of this shop before launch.",
  },
  {
    id: "address",
    text: "The unit number is still to be confirmed: public listings show both Unit 10 and Unit 14 at 2305 Markham Rd.",
  },
];
