export type CeilingFaq = { q: string; a: string };

export type CeilingLink = { href: string; label: string };

export type CeilingPageContent = {
  h1: string;
  title: string;
  description: string;
  intro: string;
  body: string;
  faqs: CeilingFaq[];
  related: CeilingLink[];
  /** Main commercial page links out to the city ceiling URLs. */
  showCityLinks?: boolean;
};
