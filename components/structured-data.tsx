
'use client'

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PromptFun",
    "url": "https://prompt.sellerfun.eu",
    "logo": "https://prompt.sellerfun.eu/logo.png",
    "description": "Die deutsche Community-Plattform für KI-Prompts",
    "founder": {
      "@type": "Organization",
      "name": "Sellerfun",
      "url": "https://sellerfun.de"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "DE",
      "addressLocality": "Deutschland"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "kontakt@sellerfun.de",
      "contactType": "customer service",
      "availableLanguage": ["de", "en"]
    },
    "sameAs": [
      "https://sellerfun.de"
    ]
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "PromptFun",
    "url": "https://prompt.sellerfun.eu",
    "description": "Erstelle, verwalte und teile deine KI-Prompts für ChatGPT, Midjourney, DALL-E und mehr",
    "inLanguage": ["de-DE", "en-US"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://prompt.sellerfun.eu/prompts?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://prompt.sellerfun.eu"
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}
