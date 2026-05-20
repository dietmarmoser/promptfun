
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

// PUT update platform
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { name } = await request.json()

    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Platform name is required' }, { status: 400 })
    }

    const platform = await prisma.platform.update({
      where: { id: params.id },
      data: { name: name.trim() }
    })

    return NextResponse.json(platform)
  } catch (error: any) {
    console.error('Error updating platform:', error)
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Platform name already exists' }, { status: 409 })
    }
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Platform not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to update platform' }, { status: 500 })
  }
}

// DELETE platform
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if platform has prompts
    const platformWithCount = await prisma.platform.findUnique({
      where: { id: params.id },
      include: {
        _count: {
          select: { prompts: true }
        }
      }
    })

    if (!platformWithCount) {
      return NextResponse.json({ error: 'Platform not found' }, { status: 404 })
    }

    if (platformWithCount._count.prompts > 0) {
      return NextResponse.json(
        { error: `Cannot delete platform with ${platformWithCount._count.prompts} prompts` },
        { status: 400 }
      )
    }

    await prisma.platform.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Platform deleted successfully' })
  } catch (error: any) {
    console.error('Error deleting platform:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Platform not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to delete platform' }, { status: 500 })
  }
}
