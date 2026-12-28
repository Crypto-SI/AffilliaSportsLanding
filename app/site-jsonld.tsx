const SITE_URL = "https://www.affilliasports.com";

/**
 * Site-wide schema.org @graph. One JSON-LD block, all nodes linked with @id
 * anchors so search engines merge them into a single entity.
 * FAQPage questions render from the same source array as the visible FAQ
 * section (src/lib/faq-content.ts) — guaranteed parity.
 */
export function buildSiteJsonLd(faqItems: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsActivityLocation",
        "@id": `${SITE_URL}/#org`,
        name: "Affillia Sports",
        alternateName: "Affillia Sports Agency",
        url: SITE_URL,
        logo: `${SITE_URL}/images/logos/favicon.svg`,
        image: `${SITE_URL}/og-card.jpg`,
        description:
          "UK football agency representing elite and semi-professional players. Licensed agents, personalized representation, financial advice and development opportunities.",
        email: "info@affilliasports.com",
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Ghana" },
          { "@type": "Country", name: "Ireland" },
        ],
        knowsAbout: [
          "player representation",
          "football agency services",
          "contract negotiation",
          "financial advice for athletes",
          "football trials and scouting",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "player inquiries",
            email: "info@affilliasports.com",
            url: `${SITE_URL}/player-applications`,
            availableLanguage: ["en"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Affillia Sports",
        publisher: { "@id": `${SITE_URL}/#org` },
        inLanguage: "en-GB",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#homepage`,
        url: SITE_URL,
        name: "Football Agency for Elite & Semi-Pro Players | Affillia Sports",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#org` },
        description:
          "Affillia Sports is a UK football agency for elite and semi-professional players: licensed agents, financial advice and trials access. Free to apply, 48-hour response.",
        inLanguage: "en-GB",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        isPartOf: { "@id": `${SITE_URL}/#homepage` },
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function SiteJsonLd({ faqItems }: { faqItems: { q: string; a: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSiteJsonLd(faqItems)) }}
    />
  );
}
