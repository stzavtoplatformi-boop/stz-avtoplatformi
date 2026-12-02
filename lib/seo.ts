import { faqItems } from "@/lib/faq";
import { siteConfig } from "@/lib/site-config";

export const seo = {
  titleDefault:
    "Автомобилни платформи под наем в Стара Загора | СТЗ Автоплатформи",
  titleTemplate: `%s | ${siteConfig.name}`,
  description:
    "Наем на автомобилни платформи и платформи за коли в Стара Загора. Равна 5 м, малка 4.5 м и дълга 6 м — резервация онлайн или по телефона.",
  keywords: [
    "платформи Стара Загора",
    "платформа Стара Загора",
    "платформи за коли",
    "автомобилни платформи под наем",
    "наем на платформа за кола",
    "ремарке платформа Стара Загора",
    "автоплатформи Стара Загора",
    "СТЗ Автоплатформи",
  ],
} as const;

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function localBusinessJsonLd() {
  const base = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${base}/#business`,
    name: siteConfig.name,
    alternateName: ["STZ Автоплатформи", "СТЗ платформи Стара Загора"],
    description: seo.description,
    url: base,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${base}/images/logo-photo.jpg`,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Стара Загора",
      addressRegion: "Стара Загора",
      addressCountry: "BG",
      streetAddress: siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.4002664,
      longitude: 25.6432641,
    },
    areaServed: [
      { "@type": "City", name: "Стара Загора" },
      { "@type": "AdministrativeArea", name: "Старозагорска област" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
    sameAs: [siteConfig.facebookUrl, siteConfig.mapsLink],
  };
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.blocks
          .map((b) => {
            if (b.type === "p") return b.text;
            if (b.type === "ul") return b.items.join(" ");
            if (b.type === "examples") {
              return b.items
                .map((ex) => `${ex.label} ${ex.ok ? "да" : "не"}`)
                .join(", ");
            }
            return "";
          })
          .filter(Boolean)
          .join(" "),
      },
    })),
  };
}

export function platformSeo(name: string, description: string) {
  return {
    title: `${name} под наем в Стара Загора`,
    description: `${description} Платформа за коли под наем в Стара Загора — резервация онлайн или по телефона.`,
  };
}
