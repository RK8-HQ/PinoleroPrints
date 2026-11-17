export const SITE = {
  url: "https://pinoleroprints.rk8.dev",
  title: "PinoleroPrints | Diseños y Sublimación en Nicaragua",
  description:
    "PinoleroPrints ofrece diseños personalizados, sublimación y productos creativos en Nicaragua.",
} as const;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "PinoleroPrints",
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/og-image.jpg`,
  telephone: "+505 8820 7075",
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "Nicaragua" },
  address: { "@type": "PostalAddress", addressCountry: "NI" },
  sameAs: [
    "https://www.instagram.com/pinoleroprints",
    "https://www.tiktok.com/@pinolero.prints",
    "https://www.facebook.com/share/1H3nidLACr/",
  ],
};
