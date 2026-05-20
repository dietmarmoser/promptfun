
import { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import PromptDetail from '@/components/prompt-detail'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const prompt = await prisma.prompt.findUnique({
    where: { id: params.id },
    include: {
      category: true,
      platform: true,
    }
  })

  if (!prompt) {
    return {
      title: 'Prompt nicht gefunden',
    }
  }

  const title = `${prompt.category?.name || 'KI'} Prompt für ${prompt.platform?.name || 'AI'}`
  const description = prompt.promptDe.length > 155 
    ? prompt.promptDe.substring(0, 155) + '...' 
    : prompt.promptDe

  return {
    title,
    description,
    keywords: [
      prompt.category?.name || '',
      prompt.platform?.name || '',
      'KI Prompt',
      'AI Prompt',
      'Prompt Beispiel'
    ],
    openGraph: {
      title,
      description,
      type: 'article',
      locale: 'de_DE',
    },
  }
}

export default async function PromptDetailPage({ params }: { params: { id: string } }) {
  // Allow public access - no login required to view prompts
  const session = await getServerSession(authOptions)

  const prompt = await prisma.prompt.findUnique({
    where: { id: params.id },
    include: {
      results: true,
      images: true,
      videos: true,
      creator: { select: { name: true, email: true } },
      category: true,
      platform: true
    }
  })

  if (!prompt) {
    notFound()
  }

  const isOwner = session?.user?.id === prompt.creatorId

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <PromptDetail prompt={prompt} isOwner={isOwner || false} />
    </div>
  )
}
