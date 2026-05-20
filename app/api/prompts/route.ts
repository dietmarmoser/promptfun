
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { uploadFile } from '@/lib/s3'

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Nicht autorisiert' }, { status: 401 })
    }

    const formData = await request.formData()
    
    const promptData = {
      categoryId: formData.get('categoryId') as string,
      platformId: formData.get('platformId') as string,
      promptDe: formData.get('promptDe') as string,
      promptEn: formData.get('promptEn') as string,
      creatorId: session.user.id
    }

    if (!promptData.categoryId || !promptData.platformId || !promptData.promptDe || !promptData.promptEn) {
      return NextResponse.json({ error: 'Alle Felder sind erforderlich' }, { status: 400 })
    }

    // Create prompt first
    const prompt = await prisma.prompt.create({
      data: promptData
    })

    // Process prompt images
    const promptImageFiles = formData.getAll('promptImages') as File[]
    const promptImages = []

    for (const imageFile of promptImageFiles) {
      if (imageFile && imageFile.size > 0) {
        const buffer = Buffer.from(await imageFile.arrayBuffer())
        const cloudStoragePath = await uploadFile(buffer, imageFile.name)
        
        const promptImage = await prisma.promptImage.create({
          data: {
            cloudStoragePath,
            promptId: prompt.id
          }
        })
        promptImages.push(promptImage)
      }
    }

    // Process prompt videos
    const promptVideoFiles = formData.getAll('promptVideos') as File[]
    const promptVideos = []

    for (const videoFile of promptVideoFiles) {
      if (videoFile && videoFile.size > 0) {
        const buffer = Buffer.from(await videoFile.arrayBuffer())
        const cloudStoragePath = await uploadFile(buffer, videoFile.name)
        
        const promptVideo = await prisma.promptVideo.create({
          data: {
            cloudStoragePath,
            promptId: prompt.id
          }
        })
        promptVideos.push(promptVideo)
      }
    }

    // Process results
    const results = []
    let resultIndex = 0

    while (formData.get(`results[${resultIndex}][typ]`)) {
      const typ = formData.get(`results[${resultIndex}][typ]`) as string
      const description = formData.get(`results[${resultIndex}][description]`) as string || ''
      const url = formData.get(`results[${resultIndex}][url]`) as string || ''

      if (typ) {
        const result = await prisma.result.create({
          data: {
            typ: typ as any,
            description,
            url: url || null,
            fileUrl: null,
            promptId: prompt.id
          }
        })
        results.push(result)
      }

      resultIndex++
    }

    return NextResponse.json({ id: prompt.id, prompt, results, promptImages, promptVideos })
  } catch (error) {
    console.error('Create prompt error:', error)
    return NextResponse.json(
      { error: 'Interner Serverfehler' },
      { status: 500 }
    )
  }
}
