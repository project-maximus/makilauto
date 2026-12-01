/** Shared content types. Editing content means editing content/*.ts, not components. */

export type Slug = string;

export interface ServiceHub {
  slug: Slug;
  /** Menu label and card title. */
  name: string;
  /** One line that says what the visitor gets. Sentence case, ends in a full stop. */
  promise: string;
  /** Two-sentence answer used at the top of the hub page. */
  answer: string;
  children: ServiceDetail[];
  photoAlt: string;
}

export interface ServiceDetail {
  slug: Slug;
  name: string;
  /** Two-sentence answer for the top of the page. */
  answer: string;
  /** Null means the price is quoted after we see the vehicle. */
  fromPrice: string | null;
  /** Null means duration depends on the job. */
  duration: string | null;
  included: string[];
  signs: string[];
  steps: { title: string; body: string }[];
  faqRefs: string[];
}

export interface Faq {
  id: string;
  question: string;
  /** 40 to 60 words, plain language. */
  answer: string;
  category: FaqCategory;
}

export type FaqCategory =
  | "After an accident"
  | "Estimates and prices"
  | "Mechanical"
  | "Calibration"
  | "Inspections";

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  scope: string;
  status: "confirmed" | "tbc";
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  source: string;
  date: string;
}

export interface Footnote {
  /** Rendered as 1, 2, 3… in order of first use on the page. */
  id: string;
  text: string;
}
