/**
 * SINGLE SOURCE OF TRUTH for FAQ content.
 * The visible FAQ section AND the FAQPage JSON-LD schema both render from
 * this array — never author questions twice (Google demotes mismatched markup).
 */
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "How do I get scouted by Affillia Sports?",
    a: "Apply through the player application form on this site — it is free, and every application is reviewed personally. Include your playing position, current or former club, and a link to highlights or full match footage if you have them.",
  },
  {
    q: "Is it free to apply to a football agency?",
    a: "Yes. Applying to Affillia Sports costs nothing. We earn only when we place players, so an application that leads to representation is always free to make.",
  },
  {
    q: "What level of players does Affillia Sports represent?",
    a: "Elite and semi-professional footballers. If you are playing regularly at a competitive level and are ready for the next step in your career, we want to hear from you.",
  },
  {
    q: "What happens after I apply?",
    a: "Our team reviews your application and typically responds within 48 hours. Successful applicants are contacted for an initial consultation with one of our licensed agents.",
  },
  {
    q: "Do you help players with finances, not just contracts?",
    a: "Yes. Beyond contract negotiation, Affillia Sports provides financial guidance so your earnings are managed responsibly throughout your career.",
  },
  {
    q: "Can international players apply?",
    a: "Yes. We consider applications from players worldwide. Include your nationality, current league, and any eligibility details for playing in the UK in your application.",
  },
];
