
import { Metadata } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import DashboardClient from '@/components/dashboard-client'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Verwalte deine KI-Prompts und entdecke neue Prompts der Community.',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/auth/login')
  }

  const [userPrompts, totalPrompts] = await Promise.all([
    prisma.prompt.findMany({
      where: { creatorId: session.user.id },
      include: {
        results: true,
        creator: { select: { name: true, email: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 6
    }),
    prisma.prompt.count()
  ])

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <DashboardClient 
        userPrompts={userPrompts}
        totalPrompts={totalPrompts}
        userName={session.user?.name || 'Unbekannt'}
      />
    </div>
  )
}
