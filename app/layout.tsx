
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SessionProvider } from '@/components/session-provider'
import { Toaster } from 'sonner'
import Navigation from '@/components/navigation'
import DonationReminder from '@/components/donation-reminder'
import CookieConsent from '@/components/cookie-consent'
import StructuredData from '@/components/structured-data'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://prompt.sellerfun.eu'),
  title: {
    default: 'PromptFun - KI-Prompts verwalten & teilen | AI Prompt Community Deutschland',
    template: '%s | PromptFun'
  },
  description: 'Erstelle, verwalte und teile deine KI-Prompts für ChatGPT, Midjourney, DALL-E und mehr. Die deutsche Community-Plattform für AI Prompt Management. Kostenlos und benutzerfreundlich.',
  keywords: ['KI Prompts', 'AI Prompts', 'ChatGPT Prompts', 'Midjourney Prompts', 'DALL-E', 'Prompt Management', 'AI Community', 'Deutschland', 'Künstliche Intelligenz', 'Prompt Bibliothek', 'Prompt Generator'],
  authors: [{ name: 'Sellerfun', url: 'https://sellerfun.de' }],
  creator: 'Sellerfun',
  publisher: 'Sellerfun',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    alternateLocale: ['en_US'],
    url: 'https://prompt.sellerfun.eu',
    siteName: 'PromptFun',
    title: 'PromptFun - KI-Prompts verwalten & teilen',
    description: 'Die deutsche Community-Plattform für KI-Prompts. Erstelle, verwalte und teile Prompts für ChatGPT, Midjourney, DALL-E und mehr.',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'PromptFun - KI-Prompts Community'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PromptFun - KI-Prompts verwalten & teilen',
    description: 'Erstelle, verwalte und teile deine KI-Prompts für ChatGPT, Midjourney, DALL-E und mehr.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://prompt.sellerfun.eu',
    languages: {
      'de-DE': 'https://prompt.sellerfun.eu',
      'en-US': 'https://prompt.sellerfun.eu',
    },
  },
  verification: {
    google: '715cef06b4dbdab1',
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  return (
    <html lang="de">
      <head>
        <StructuredData />
        {gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={inter.className}>
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                {children}
              </main>
            </div>
            <DonationReminder />
            <CookieConsent />
            <Toaster position="bottom-right" />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
