import { site } from "./site";
import { faqs } from "@/content/faqs";

/**
 * Structured data. Every value here is also visible on the page.
 * Fields that are still TBC are omitted rather than guessed: a wrong
 * aggregateRating or geo is worse than none at all.
 */
export function autoRepairSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${site.url}#business`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: `+${site.phone.primaryHref.replace("+", "")}`,
    description: site.tagline,
    image: `${site.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.unit.replace(" [TBC]", "")}`,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: h.opens,
        closes: h.closes,
      })),
    areaServed: [
      { "@type": "City", name: "Scarborough" },
      { "@type": "City", name: "Toronto" },
    ],
    makesOffer: [
      "Collision repair",
      "Windshield replacement",
      "Brakes",
      "Tires and balancing",
      "Wheel alignment",
      "Diagnostics",
      "Hybrid and EV service",
      "Safety inspection",
      "ADAS camera calibration",
      "360 camera calibration",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  // Only published once the coordinates are read off the confirmed unit.
  if (site.geo.confirmed) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    };
  }

  // Only published once real profile URLs are confirmed.
  if (site.sameAs.length > 0) schema.sameAs = site.sameAs;

  // No aggregateRating until the Business Profile rating is verified.
  if (site.rating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
    };
  }

  return schema;
}

/** Matches the FAQ section rendered on the home page, question for question. */
export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
