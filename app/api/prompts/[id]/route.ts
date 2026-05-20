
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { uploadFile, deleteFile } from '@/lib/s3'

export const dynamic = "force-dynamic"

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Nicht autorisiert' }, { status: 401 })
    }

    const promptId = params.id
    const formData = await request.formData()
    
    const promptData = {
      categoryId: formData.get('categoryId') as string,
      platformId: formData.get('platformId') as string,
      promptDe: formData.get('promptDe') as string,
      promptEn: formData.get('promptEn') as string
    }

    // Update prompt
    const prompt = await prisma.prompt.update({
      where: { id: promptId },
      data: promptData
    })

    // Get existing images to determine which to keep/delete
    const existingImages = await prisma.promptImage.findMany({
      where: { promptId }
    })

    // Get IDs of images to keep
    const existingImageIdsToKeep: string[] = []
    let imageIdIndex = 0
    while (formData.get(`existingImageIds[${imageIdIndex}]`)) {
      const id = formData.get(`existingImageIds[${imageIdIndex}]`) as string
      if (id) {
        existingImageIdsToKeep.push(id)
      }
      imageIdIndex++
    }

    // Delete images that are no longer needed
    const imagesToDelete = existingImages.filter(img => !existingImageIdsToKeep.includes(img.id))
    for (const image of imagesToDelete) {
      try {
        await deleteFile(image.cloudStoragePath)
        await prisma.promptImage.delete({
          where: { id: image.id }
        })
      } catch (error) {
        console.error('Error deleting image:', error)
      }
    }

    // Process new prompt images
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

    // Get existing videos to determine which to keep/delete
    const existingVideos = await prisma.promptVideo.findMany({
      where: { promptId }
    })

    // Get IDs of videos to keep
    const existingVideoIdsToKeep: string[] = []
    let videoIdIndex = 0
    while (formData.get(`existingVideoIds[${videoIdIndex}]`)) {
      const id = formData.get(`existingVideoIds[${videoIdIndex}]`) as string
      if (id) {
        existingVideoIdsToKeep.push(id)
      }
      videoIdIndex++
    }

    // Delete videos that are no longer needed
    const videosToDelete = existingVideos.filter(vid => !existingVideoIdsToKeep.includes(vid.id))
    for (const video of videosToDelete) {
      try {
        await deleteFile(video.cloudStoragePath)
        await prisma.promptVideo.delete({
          where: { id: video.id }
        })
      } catch (error) {
        console.error('Error deleting video:', error)
      }
    }

    // Process new prompt videos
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

    // Delete existing results
    const existingResults = await prisma.result.findMany({
      where: { promptId }
    })

    for (const result of existingResults) {
      if (result.fileUrl) {
        try {
          await deleteFile(result.fileUrl)
        } catch (error) {
          console.error('Error deleting file:', error)
        }
      }
    }

    await prisma.result.deleteMany({
      where: { promptId }
    })

    // Create new results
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
    console.error('Update prompt error:', error)
    return NextResponse.json(
      { error: 'Interner Serverfehler' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Nicht autorisiert' }, { status: 401 })
    }

    const promptId = params.id

    // Check if user owns the prompt
    const prompt = await prisma.prompt.findUnique({
      where: { id: promptId },
      include: { 
        results: true,
        images: true,
        videos: true
      }
    })

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt nicht gefunden' }, { status: 404 })
    }

    if (prompt.creatorId !== session.user.id) {
      return NextResponse.json({ error: 'Nicht berechtigt' }, { status: 403 })
    }

    // Delete result files from S3
    for (const result of prompt.results) {
      if (result.fileUrl) {
        try {
          await deleteFile(result.fileUrl)
        } catch (error) {
          console.error('Error deleting file:', error)
        }
      }
    }

    // Delete prompt images from S3
    for (const image of prompt.images) {
      try {
        await deleteFile(image.cloudStoragePath)
      } catch (error) {
        console.error('Error deleting image:', error)
      }
    }

    // Delete prompt videos from S3
    for (const video of prompt.videos) {
      try {
        await deleteFile(video.cloudStoragePath)
      } catch (error) {
        console.error('Error deleting video:', error)
      }
    }

    // Delete prompt (cascade will delete results and images)
    await prisma.prompt.delete({
      where: { id: promptId }
    })

    return NextResponse.json({ message: 'Prompt gelöscht' })
  } catch (error) {
    console.error('Delete prompt error:', error)
    return NextResponse.json(
      { error: 'Interner Serverfehler' },
      { status: 500 }
    )
  }
}
