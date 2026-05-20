
import { Metadata } from 'next'
import DonateClient from '@/components/donate-client'

export const metadata: Metadata = {
  title: 'Unterstütze PromptFun',
  description: 'Unterstütze PromptFun mit einer freiwilligen Spende. Pay What You Want - entscheide selbst, was dir unsere Plattform wert ist.',
  openGraph: {
    title: 'Unterstütze PromptFun',
    description: 'Pay What You Want - unterstütze die KI-Prompt Community',
  },
}

export default function DonatePage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <DonateClient />
    </div>
  )
}
