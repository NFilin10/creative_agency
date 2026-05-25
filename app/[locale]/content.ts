export const locales = ["en", "et"] as const;

export type Locale = (typeof locales)[number];
export type ServiceIconKey =
  | "search"
  | "target"
  | "social"
  | "video"
  | "analytics"
  | "brand";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://creativeperformance.agency";

export const languageNames: Record<Locale, string> = {
  en: "English",
  et: "Eesti"
};

export const content = {
  en: {
    meta: {
      title: "Creative Performance Agency | SEO, Ads, Social & AI Video",
      description:
        "A creative performance agency building scalable growth systems with SEO, Google Ads, paid social, AI video production, analytics, and reporting.",
      keywords: [
        "creative performance agency",
        "SEO agency",
        "Google Ads agency",
        "paid social marketing",
        "AI video advertising",
        "performance marketing analytics"
      ]
    },
    nav: {
      services: "Services",
      method: "Method",
      analytics: "Analytics",
      contact: "Contact"
    },
    theme: {
      dark: "Switch to dark theme",
      light: "Switch to light theme"
    },
    hero: {
      eyebrow: "Creative Performance Agency",
      title: "Creative Performance Agency",
      lead:
        "We don’t just run ads — we build scalable growth systems.",
      body:
        "Data-driven marketing, high-converting creatives, and measurable results.",
      punch: "Grow faster. Scale smarter. Win your market.",
      primaryCta: "Book a growth audit",
      secondaryCta: "Explore services",
      signals: ["SEO", "Google Ads", "Paid social", "AI video", "Analytics"]
    },
    stats: [
      { value: "280%", label: "organic traffic growth model" },
      { value: "4.9x", label: "ROI-focused campaign logic" },
      { value: "120+", label: "creative tests structured" },
      { value: "24/7", label: "analytics visibility" }
    ],
    servicesTitle: "Services built for compounding growth",
    servicesIntro:
      "Every channel has a job. We connect search intent, paid acquisition, social trust, creative velocity, and reporting into one growth engine.",
    services: [
      {
        icon: "search",
        title: "SEO & Organic Growth",
        tags: ["Technical SEO", "Content strategy", "Authority building"],
        text:
          "We position your business at the top of search results where your customers are already looking. Our SEO strategies combine technical excellence, high-value content, and authority building to generate consistent, high-intent traffic."
      },
      {
        icon: "target",
        title: "Performance Advertising",
        tags: ["Google Search", "YouTube", "Paid media"],
        text:
          "We design and manage ROI-focused campaigns across Google Search, YouTube, and paid media. Every campaign is optimized to acquire customers efficiently and scale profitably."
      },
      {
        icon: "social",
        title: "Social Media Growth & Paid Social",
        tags: ["Instagram", "TikTok", "Meta ads"],
        text:
          "We turn social media into a powerful acquisition channel with strategic content, precise targeting, and campaigns that build brand authority while generating consistent leads."
      },
      {
        icon: "video",
        title: "AI Video Production & High-Converting Creatives",
        tags: ["AI videos", "Ad creatives", "Short-form content"],
        text:
          "We create high-impact video ads that capture attention and drive conversions. Using advanced AI tools and creative strategy, we produce scalable content tailored for performance marketing."
      },
      {
        icon: "analytics",
        title: "Analytics, Tracking & Performance Optimization",
        tags: ["Dashboards", "Events", "Reports"],
        text:
          "We set up clean measurement, dashboards, event tracking, and reporting rhythms so every decision is backed by performance data instead of guesswork."
      },
      {
        icon: "brand",
        title: "Branding & Advertising Systems",
        tags: ["Positioning", "Messaging", "Visual systems"],
        text:
          "We sharpen your brand message and translate it into campaign-ready advertising assets, visual systems, and conversion-focused creative directions."
      }
    ],
    methodTitle: "A growth system, not a random campaign",
    method: [
      {
        title: "Map demand",
        text:
          "We analyze search, audience, competitors, and funnel gaps to find the strongest acquisition angles."
      },
      {
        title: "Build creative",
        text:
          "We create messages, videos, and ad concepts that match each stage of the buyer journey."
      },
      {
        title: "Launch with control",
        text:
          "We run campaigns with clean tracking, budget discipline, and clear testing priorities."
      },
      {
        title: "Report and optimize",
        text:
          "We turn performance data into weekly decisions, clearer forecasts, and sharper next moves."
      }
    ],
    console: {
      title: "Performance engine",
      text:
        "Growth accelerates when traffic quality, creative strength, and tracking clarity improve together.",
      traffic: "Traffic quality",
      creative: "Creative strength",
      tracking: "Tracking clarity",
      result: "Compounding lift",
      label: "model score"
    },
    proof: {
      title: "What the reporting makes visible",
      points: [
        "Which keywords, creatives, and audiences create qualified demand",
        "Where budget scales profitably and where it should slow down",
        "Which landing page, funnel, and messaging changes increase conversion",
        "How every channel contributes to pipeline, revenue, and momentum"
      ]
    },
    cta: {
      title: "Ready to turn marketing into a measurable growth system?",
      text:
        "Tell us what you want to scale. We’ll map the channels, creative angles, and reporting structure that can get you there.",
      button: "Start the conversation"
    },
    contact: {
      heading: "Let’s grow your brand",
      text:
        "Get a focused strategy for SEO, Google Ads, social media growth, AI videos, and performance reporting.",
      name: "Your name",
      email: "Email address",
      company: "Company or website",
      message: "Tell us about your project",
      submit: "Send message",
      success: "Message ready. We’ll get back to you shortly."
    }
  },
  et: {
    meta: {
      title: "Creative Performance Agency | SEO, Reklaamid, Sotsiaalmeedia ja AI Video",
      description:
        "Creative performance agency, mis ehitab skaleeritavaid kasvusüsteeme SEO, Google Ads, sotsiaalmeedia reklaamide, AI videote, analüütika ja aruandlusega.",
      keywords: [
        "creative performance agency",
        "SEO agentuur",
        "Google Ads agentuur",
        "sotsiaalmeedia turundus",
        "AI videoreklaam",
        "performance turunduse analüütika"
      ]
    },
    nav: {
      services: "Teenused",
      method: "Meetod",
      analytics: "Analüütika",
      contact: "Kontakt"
    },
    theme: {
      dark: "Lülita tumedale teemale",
      light: "Lülita heledale teemale"
    },
    hero: {
      eyebrow: "Creative Performance Agency",
      title: "Creative Performance Agency",
      lead:
        "Me ei käivita lihtsalt reklaame — me ehitame skaleeritavaid ärikasvu süsteeme.",
      body:
        "Andmepõhine turundus, kõrge konversiooniga loovad lahendused ja mõõdetavad tulemused.",
      punch: "Kasvake kiiremini. Skaleeruge targemini. Võitke turg.",
      primaryCta: "Broneeri kasvuaudit",
      secondaryCta: "Vaata teenuseid",
      signals: ["SEO", "Google Ads", "Paid social", "AI video", "Analüütika"]
    },
    stats: [
      { value: "280%", label: "orgaanilise liikluse kasvumudel" },
      { value: "4.9x", label: "ROI-le suunatud kampaanialoogika" },
      { value: "120+", label: "struktureeritud loovtesti" },
      { value: "24/7", label: "analüütika nähtavus" }
    ],
    servicesTitle: "Teenused, mis loovad kumulatiivset kasvu",
    servicesIntro:
      "Igal kanalil on oma roll. Me ühendame otsingukavatsuse, tasulise kliendihanke, sotsiaalse usalduse, loova kiiruse ja aruandluse üheks kasvumootoriks.",
    services: [
      {
        icon: "search",
        title: "SEO ja orgaaniline kasv",
        tags: ["Tehniline SEO", "Sisustrateegia", "Autoriteet"],
        text:
          "Me tõstame teie ettevõtte otsingutulemuste tippu, kus teie kliendid juba otsivad. Meie SEO-strateegiad ühendavad tehnilise tipptaseme, väärtusliku sisu ja autoriteedi kasvatamise, et tuua järjepidevat kõrge kavatsusega liiklust."
      },
      {
        icon: "target",
        title: "Performance-reklaamid",
        tags: ["Google Search", "YouTube", "Tasuline meedia"],
        text:
          "Me disainime ja haldame ROI-le keskenduvaid kampaaniaid Google Searchis, YouTube’is ja tasulises meedias. Iga kampaania on optimeeritud klientide efektiivseks hankimiseks ja kasumlikuks skaleerimiseks."
      },
      {
        icon: "social",
        title: "Sotsiaalmeedia kasv ja paid social",
        tags: ["Instagram", "TikTok", "Meta reklaamid"],
        text:
          "Me muudame sotsiaalmeedia tugevaks kliendihankekanaliks strateegilise sisu, täpse sihtimise ja kampaaniatega, mis kasvatavad brändi usaldust ning toovad järjepidevaid müügivihjeid."
      },
      {
        icon: "video",
        title: "AI videoproduktsioon ja konverteerivad loovlahendused",
        tags: ["AI videod", "Reklaamikreatiivid", "Lühivorm"],
        text:
          "Me loome mõjusaid videoreklaame, mis köidavad tähelepanu ja suurendavad konversioone. Täiustatud AI-tööriistade ja loova strateegia abil toodame skaleeritavat sisu performance-turunduseks."
      },
      {
        icon: "analytics",
        title: "Analüütika, jälgimine ja optimeerimine",
        tags: ["Dashboard’id", "Sündmused", "Aruanded"],
        text:
          "Seadistame korrektse mõõtmise, dashboard’id, sündmuste jälgimise ja aruandluse rütmi, et otsused põhineksid andmetel, mitte oletustel."
      },
      {
        icon: "brand",
        title: "Bränding ja reklaamisüsteemid",
        tags: ["Positsioneerimine", "Sõnumid", "Visuaalsüsteemid"],
        text:
          "Teravdame teie brändisõnumit ning muudame selle kampaaniavalmis reklaamivaradeks, visuaalseteks süsteemideks ja konversioonile suunatud loovsuundadeks."
      }
    ],
    methodTitle: "Kasvusüsteem, mitte juhuslik kampaania",
    method: [
      {
        title: "Kaardistame nõudluse",
        text:
          "Analüüsime otsinguid, sihtrühmi, konkurente ja müügilehtri lünki, et leida tugevaimad kasvunurgad."
      },
      {
        title: "Loome kreatiivid",
        text:
          "Loome sõnumid, videod ja reklaamikontseptsioonid, mis sobivad ostuteekonna igasse etappi."
      },
      {
        title: "Käivitame kontrollitult",
        text:
          "Juhime kampaaniaid korrektse jälgimise, eelarvedistsipliini ja selgete testimisprioriteetidega."
      },
      {
        title: "Aruandlus ja optimeerimine",
        text:
          "Muudame tulemuste andmed iganädalasteks otsusteks, selgemateks prognoosideks ja täpsemateks järgmisteks sammudeks."
      }
    ],
    console: {
      title: "Performance-mootor",
      text:
        "Kasv kiireneb siis, kui liikluse kvaliteet, loovlahenduste tugevus ja jälgimise selgus paranevad koos.",
      traffic: "Liikluse kvaliteet",
      creative: "Loovlahenduste tugevus",
      tracking: "Jälgimise selgus",
      result: "Kumulatiivne tõus",
      label: "mudeli skoor"
    },
    proof: {
      title: "Mida aruandlus nähtavaks teeb",
      points: [
        "Millised märksõnad, kreatiivid ja sihtrühmad loovad kvalifitseeritud nõudlust",
        "Kus eelarve skaleerub kasumlikult ja kus tasub tempot vähendada",
        "Millised maandumislehe, lehtri ja sõnumi muudatused tõstavad konversiooni",
        "Kuidas iga kanal mõjutab müügitoru, tulu ja kasvuhoogu"
      ]
    },
    cta: {
      title: "Valmis muutma turunduse mõõdetavaks kasvusüsteemiks?",
      text:
        "Rääkige, mida soovite skaleerida. Me kaardistame kanalid, loovsuunad ja aruandluse struktuuri, mis aitab sinna jõuda.",
      button: "Alusta vestlust"
    },
    contact: {
      heading: "Kasvatame teie brändi",
      text:
        "Saage fookustatud strateegia SEO, Google Ads reklaamide, sotsiaalmeedia kasvu, AI videote ja performance-aruandluse jaoks.",
      name: "Teie nimi",
      email: "E-posti aadress",
      company: "Ettevõte või veebileht",
      message: "Rääkige oma projektist",
      submit: "Saada sõnum",
      success: "Sõnum on valmis. Võtame teiega peagi ühendust."
    }
  }
} as const;

export type PageContent = (typeof content)[Locale];
