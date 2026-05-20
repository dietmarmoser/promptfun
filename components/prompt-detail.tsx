
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Edit, 
  Trash2, 
  User, 
  Calendar, 
  ExternalLink, 
  Download, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Globe,
  ArrowLeft 
} from 'lucide-react'
import { toast } from 'sonner'
import { downloadFile } from '@/lib/s3'

interface PromptDetailProps {
  prompt: any
  isOwner: boolean
}

export default function PromptDetail({ prompt, isOwner }: PromptDetailProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const resultTypeIcons: Record<string, any> = {
    IMAGE: ImageIcon,
    DOCUMENT: FileText,
    VIDEO: Video,
    LANDINGPAGE: Globe
  }

  const resultTypeLabels: Record<string, string> = {
    IMAGE: 'Bild',
    DOCUMENT: 'Dokument',
    VIDEO: 'Video',
    LANDINGPAGE: 'Landingpage'
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`/api/prompts/${prompt.id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        toast.success('Prompt gelöscht!')
        router.push('/prompts')
      } else {
        toast.error('Fehler beim Löschen')
      }
    } catch (error) {
      toast.error('Fehler beim Löschen')
    } finally {
      setIsDeleting(false)
      setShowDeleteConfirm(false)
    }
  }

  const handleDownload = async (fileUrl: string, fileName?: string) => {
    try {
      const signedUrl = await downloadFile(fileUrl)
      const link = document.createElement('a')
      link.href = signedUrl
      link.target = '_blank'
      if (fileName) {
        link.download = fileName
      }
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      toast.error('Fehler beim Herunterladen der Datei')
    }
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="gap-2 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Zurück
        </Button>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl mb-3">{prompt.hauptthema}</CardTitle>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{prompt?.creator?.name || 'Unbekannt'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(prompt.createdAt).toLocaleDateString('de-DE')}</span>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    {prompt.plattform}
                  </Badge>
                </div>
              </div>
              
              {isOwner && (
                <div className="flex gap-2">
                  <Link href={`/prompts/${prompt.id}/edit`}>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Edit className="w-4 h-4" />
                      Bearbeiten
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2 text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    <Trash2 className="w-4 h-4" />
                    Löschen
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <Alert variant="destructive">
            <AlertDescription className="flex items-center justify-between">
              <span>Möchtest du diesen Prompt wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.</span>
              <div className="flex gap-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                >
                  Abbrechen
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Löschen...' : 'Löschen'}
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Prompt Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className="bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">Prompt Inhalt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-2 text-gray-700">Deutsch:</h4>
              <p className="text-gray-600 whitespace-pre-wrap">{prompt.promptDe}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-gray-700">English:</h4>
              <p className="text-gray-600 whitespace-pre-wrap">{prompt.promptEn}</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Prompt Images */}
      {prompt?.images?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl">Bilder zum Prompt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {prompt.images.map((image: any, index: number) => (
                  <div key={image.id} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                    <Image
                      src={`/api/files/${image.cloudStoragePath}`}
                      alt={`Prompt Bild ${index + 1}`}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    <button
                      onClick={() => handleDownload(image.cloudStoragePath, `prompt-image-${index + 1}.jpg`)}
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Download className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Prompt Videos */}
      {prompt?.videos?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.175 }}
        >
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl">Videos zum Prompt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {prompt.videos.map((video: any, index: number) => (
                  <div key={video.id} className="relative bg-gray-100 rounded-lg overflow-hidden group">
                    <video
                      src={`/api/files/${video.cloudStoragePath}`}
                      className="w-full h-auto min-h-[300px] object-contain"
                      controls
                      preload="metadata"
                    />
                    <button
                      onClick={() => handleDownload(video.cloudStoragePath, `prompt-video-${index + 1}.mp4`)}
                      className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      <Download className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Results */}
      {prompt?.results?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl">Ergebnisse</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                {prompt.results.map((result: any, index: number) => {
                  const IconComponent = resultTypeIcons[result.typ] || FileText
                  
                  return (
                    <Card key={result.id} className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-purple-600" />
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline">
                              {resultTypeLabels[result.typ]}
                            </Badge>
                            {result.description && (
                              <span className="text-sm text-gray-600">{result.description}</span>
                            )}
                          </div>

                          {/* File Preview */}
                          {result.fileUrl && result.typ === 'IMAGE' && (
                            <div className="relative w-full max-w-md aspect-video bg-gray-100 rounded-lg overflow-hidden">
                              <Image
                                src={`/api/files/${encodeURIComponent(result.fileUrl)}`}
                                alt={result.description || 'Result image'}
                                fill
                                className="object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.style.display = 'none'
                                }}
                              />
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex flex-wrap gap-2">
                            {result.url && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => window.open(result.url, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Link öffnen
                              </Button>
                            )}
                            
                            {result.fileUrl && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => handleDownload(result.fileUrl, result.description)}
                              >
                                <Download className="w-4 h-4" />
                                Datei herunterladen
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
