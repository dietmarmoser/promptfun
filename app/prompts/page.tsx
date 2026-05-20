
import { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import PromptsClient from '@/components/prompts-client'

export const metadata: Metadata = {
  title: 'KI-Prompts durchsuchen',
  description: 'Durchsuche tausende KI-Prompts für ChatGPT, Midjourney, DALL-E und mehr. Finde die besten Prompts der Community oder teile deine eigenen.',
  keywords: ['Prompts durchsuchen', 'KI Prompts finden', 'ChatGPT Beispiele', 'Midjourney Prompts', 'AI Prompt Bibliothek'],
  openGraph: {
    title: 'KI-Prompts durchsuchen | PromptFun',
    description: 'Durchsuche tausende KI-Prompts der Community',
  },
}

interface SearchParams {
  search?: string
  platform?: string
}

export default async function PromptsPage({ 
  searchParams 
}: { 
  searchParams?: SearchParams 
}) {
  // Allow public access - no login required
  const session = await getServerSession(authOptions)

  const search = searchParams?.search
  const platformFilter = searchParams?.platform

  const whereClause: any = {}
  
  if (search) {
    whereClause.OR = [
      { category: { name: { contains: search, mode: 'insensitive' } } },
      { platform: { name: { contains: search, mode: 'insensitive' } } },
      { promptDe: { contains: search, mode: 'insensitive' } },
      { promptEn: { contains: search, mode: 'insensitive' } }
    ]
  }
  
  if (platformFilter && platformFilter !== 'alle') {
    whereClause.platformId = platformFilter
  }

  const [prompts, platforms] = await Promise.all([
    prisma.prompt.findMany({
      where: whereClause,
      include: {
        results: true,
        creator: { select: { name: true, email: true } },
        category: true,
        platform: true
      },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.platform.findMany({
      orderBy: { name: 'asc' }
    })
  ])

  const uniquePlatforms = platforms.map(p => ({ id: p.id, name: p.name }))

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <PromptsClient 
        prompts={prompts}
        platforms={uniquePlatforms}
        currentUserId={session?.user?.id || ''}
        isLoggedIn={!!session}
      />
    </div>
  )
}
