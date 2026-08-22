/* ------------------------------------------------------------------
   Single source of truth for business details. Everything marked
   PLACEHOLDER must be replaced with the shop's real information
   before launch — structured data that lies about a business is worse
   than none at all, and Google will act on what is here.
   ------------------------------------------------------------------ */

export const site = {
  name: "Three Axis Graphics",
  shortName: "3AG",
  legalName: "Three Axis Graphics",
  url: "https://threeaxisgraphics.ca", // PLACEHOLDER — set the real domain
  /* Primary number: what tap-to-call dials. */
  tel: "+15199815525",
  telDisplay: "(519) 981-5525",
  telAlt: "+16478857607",
  telAltDisplay: "(647) 885-7607",
  email: "team.threeaxismedia@gmail.com",
  description:
    "Three Axis Graphics — cut vinyl decals, rear window graphics, partial wraps and full printed commercial wraps for vehicles, trailers and box trucks. Installed in Ottawa, Ontario.",
  ogImage: "/og.jpg",

  address: {
    street: "571 Flagstaff Drive",
    locality: "Ottawa",
    region: "ON",
    postalCode: "K2J 7B3",
    country: "CA",
  },

  /* Geocoded from the address above via OSM Nominatim, and the same
     point the map artwork is centred on. If the address changes,
     re-geocode and regenerate the map — see README. */
  geo: { lat: 45.2485806, lon: -75.7577932 },

  /* Ottawa is the only location the shop has confirmed. Add the
     surrounding municipalities once someone verifies they are served —
     do not assume them. */
  areaServed: ["Ottawa", "Nepean", "Barrhaven"],

  /* UNKNOWN — the shop has not supplied opening hours. Leave empty:
     the schema omits the field entirely rather than publishing a guess.
     Format when known:
       { days: ["Monday","Tuesday"], opens: "08:00", closes: "17:00" }  */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],

  sameAs: [] as string[], // social profiles, when there are any
};

/* AutoBodyShop is the closest schema.org type for a vehicle graphics
   installer; it inherits everything LocalBusiness offers. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: site.tel,
    ...(site.telAlt ? { contactPoint: [{ "@type": "ContactPoint", telephone: site.tel, contactType: "sales", areaServed: "CA" }, { "@type": "ContactPoint", telephone: site.telAlt, contactType: "sales", areaServed: "CA" }] } : {}),
    email: site.email,
    description: site.description,
    image: `${site.url}${site.ogImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lon,
    },
    areaServed: site.areaServed.map((n) => ({ "@type": "City", name: n })),
    ...(site.openingHours.length
      ? {
          openingHoursSpecification: site.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    makesOffer: [
      "Cut vinyl decals",
      "Rear window graphics",
      "Partial vehicle wraps",
      "Full printed commercial vehicle wraps",
      "Trailer and box truck graphics",
    ].map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s, serviceType: s },
    })),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}
