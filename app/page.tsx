
import { Metadata } from 'next'
import Hero from '@/components/hero'

export const metadata: Metadata = {
  title: 'KI-Prompts verwalten & teilen | PromptFun Deutschland',
  description: 'Die führende deutsche Plattform für KI-Prompts. Erstelle, verwalte und teile Prompts für ChatGPT, Midjourney, DALL-E, Claude und mehr. Kostenlos für die DACH-Region.',
  keywords: ['KI Prompts Deutschland', 'AI Prompts Österreich', 'Prompts Schweiz', 'ChatGPT Deutsch', 'Midjourney Deutschland', 'KI Tools DACH', 'Prompt Community'],
  openGraph: {
    title: 'KI-Prompts verwalten & teilen | PromptFun Deutschland',
    description: 'Die führende deutsche Plattform für KI-Prompts. Kostenlos für die DACH-Region.',
    url: 'https://prompt.sellerfun.eu',
    locale: 'de_DE',
  },
  alternates: {
    canonical: 'https://prompt.sellerfun.eu',
    languages: {
      'de-DE': 'https://prompt.sellerfun.eu',
      'de-AT': 'https://prompt.sellerfun.eu',
      'de-CH': 'https://prompt.sellerfun.eu',
    },
  },
  other: {
    'geo.region': 'DE',
    'geo.placename': 'Deutschland',
    'geo.position': '51.1657;10.4515',
  },
}

export default function Home() {
  return <Hero />
}
