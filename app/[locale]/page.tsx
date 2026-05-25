import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "../components/LandingPage";
import { content, isLocale, locales, siteUrl, type Locale } from "./content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const copy = content[locale];
  const url = `${siteUrl}/${locale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: copy.meta.title,
    description: copy.meta.description,
    keywords: [...copy.meta.keywords],
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/en`,
        et: `${siteUrl}/et`,
        "x-default": `${siteUrl}/en`
      }
    },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      url,
      siteName: "Creative Performance Agency",
      locale: locale === "et" ? "et_EE" : "en_US",
      type: "website",
      images: [
        {
          url: "/assets/creative-agency-hero.png",
          width: 1717,
          height: 916,
          alt: "Creative performance marketing workspace with analytics and campaign visuals"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: copy.meta.title,
      description: copy.meta.description,
      images: ["/assets/creative-agency-hero.png"]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1
      }
    }
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = content[locale];
  const serviceNames = copy.services.map((service) => service.title);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Creative Performance Agency",
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/assets/creative-agency-hero.png`,
    description: copy.meta.description,
    areaServed: ["Estonia", "European Union", "International"],
    availableLanguage: locales.map((item) => item.toUpperCase()),
    serviceType: serviceNames,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.servicesTitle,
      itemListElement: serviceNames.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name
        }
      }))
    }
  };

  return (
    <>
      <LandingPage copy={copy} locale={locale as Locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
        }}
      />
    </>
  );
}
