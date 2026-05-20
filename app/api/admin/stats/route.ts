
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [
      totalUsers,
      totalPrompts,
      totalCategories,
      totalPlatforms,
      totalResults
    ] = await Promise.all([
      prisma.user.count(),
      prisma.prompt.count(),
      prisma.category.count(),
      prisma.platform.count(),
      prisma.result.count()
    ])

    return NextResponse.json({
      totalUsers,
      totalPrompts,
      totalCategories,
      totalPlatforms,
      totalResults
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
