
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

// GET all platforms
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const platforms = await prisma.platform.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { prompts: true }
        }
      }
    })

    return NextResponse.json(platforms)
  } catch (error) {
    console.error('Error fetching platforms:', error)
    return NextResponse.json({ error: 'Failed to fetch platforms' }, { status: 500 })
  }
}

// POST new platform
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { name } = await request.json()

    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Platform name is required' }, { status: 400 })
    }

    const platform = await prisma.platform.create({
      data: { name: name.trim() }
    })

    return NextResponse.json(platform, { status: 201 })
  } catch (error: any) {
    console.error('Error creating platform:', error)
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Platform already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create platform' }, { status: 500 })
  }
}
