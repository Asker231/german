import { profile } from "@/content"

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: profile.name,
      description: `${profile.headline}. ${profile.lead}`,
      serviceType: profile.headline,
      inLanguage: "ru",
    },
    {
      "@type": "FAQPage",
      mainEntity: profile.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
}

export function SiteJsonLd() {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
