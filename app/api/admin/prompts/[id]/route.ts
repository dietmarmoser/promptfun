
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { deleteFile } from '@/lib/s3'

// DELETE prompt (admin can delete any prompt)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || !(session.user as any).isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get prompt with results to delete files from S3
    const prompt = await prisma.prompt.findUnique({
      where: { id: params.id },
      include: { results: true }
    })

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 })
    }

    // Delete files from S3
    for (const result of prompt.results) {
      if (result.fileUrl) {
        try {
          await deleteFile(result.fileUrl)
        } catch (error) {
          console.error('Error deleting file from S3:', error)
        }
      }
    }

    // Delete prompt (cascade will delete results)
    await prisma.prompt.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Prompt deleted successfully' })
  } catch (error: any) {
    console.error('Error deleting prompt:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to delete prompt' }, { status: 500 })
  }
}
