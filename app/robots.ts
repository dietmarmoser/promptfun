
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/prompts',
          '/prompts/*',
          '/impressum',
          '/datenschutz',
          '/agb',
          '/donate',
        ],
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard',
          '/_next/',
          '/auth/',
          '/prompts/new',
          '/prompts/*/edit',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/prompts',
          '/prompts/*',
        ],
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard',
          '/auth/',
          '/prompts/new',
          '/prompts/*/edit',
        ],
        crawlDelay: 0,
      },
      {
        userAgent: 'Bingbot',
        allow: [
          '/',
          '/prompts',
          '/prompts/*',
        ],
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard',
          '/auth/',
          '/prompts/new',
          '/prompts/*/edit',
        ],
        crawlDelay: 0,
      },
    ],
    sitemap: 'https://prompt.sellerfun.eu/sitemap.xml',
    host: 'https://prompt.sellerfun.eu',
  }
}
