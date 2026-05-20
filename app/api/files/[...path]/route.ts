
import { NextRequest, NextResponse } from 'next/server'
import { downloadFile } from '@/lib/s3'

export const dynamic = "force-dynamic"

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    // Reconstruct the full S3 key from the path segments
    const key = params.path.join('/')
    
    // Get signed URL from S3
    const signedUrl = await downloadFile(key)
    
    // Redirect to the signed URL
    return NextResponse.redirect(signedUrl)
  } catch (error) {
    console.error('File access error:', error)
    return NextResponse.json(
      { error: 'Datei nicht gefunden' },
      { status: 404 }
    )
  }
}
