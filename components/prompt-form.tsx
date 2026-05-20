
'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Upload, Link2, X, Plus, FileText, Image, Video, Globe, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import AIPromptGenerator from '@/components/ai-prompt-generator'
import NextImage from 'next/image'

interface PromptImage {
  id?: string
  file?: File
  cloudStoragePath?: string
  previewUrl?: string
}

interface PromptVideo {
  id?: string
  file?: File
  cloudStoragePath?: string
  previewUrl?: string
}

interface Result {
  id?: string
  typ: 'IMAGE' | 'DOCUMENT' | 'VIDEO' | 'LANDINGPAGE'
  url?: string
  description?: string
  fileUrl?: string
}



interface Category {
  id: string
  name: string
}

interface Platform {
  id: string
  name: string
}

interface PromptFormProps {
  prompt?: any
}

export default function PromptForm({ prompt }: PromptFormProps) {
  const router = useRouter()
  const imageInputRef = useRef<HTMLInputElement | null>(null)
  const videoInputRef = useRef<HTMLInputElement | null>(null)
  
  const [categories, setCategories] = useState<Category[]>([])
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [loadingOptions, setLoadingOptions] = useState(true)
  const [showAIGenerator, setShowAIGenerator] = useState(false)
  
  const [formData, setFormData] = useState({
    categoryId: prompt?.categoryId || '',
    platformId: prompt?.platformId || '',
    promptDe: prompt?.promptDe || '',
    promptEn: prompt?.promptEn || ''
  })
  
  const [promptImages, setPromptImages] = useState<PromptImage[]>(
    prompt?.images?.map((img: any) => ({
      id: img.id,
      cloudStoragePath: img.cloudStoragePath
    })) || []
  )
  
  const [promptVideos, setPromptVideos] = useState<PromptVideo[]>(
    prompt?.videos?.map((vid: any) => ({
      id: vid.id,
      cloudStoragePath: vid.cloudStoragePath
    })) || []
  )
  
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [categoriesRes, platformsRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/platforms')
        ])
        
        const categoriesData = await categoriesRes.json()
        const platformsData = await platformsRes.json()
        
        setCategories(categoriesData)
        setPlatforms(platformsData)
      } catch (error) {
        toast.error('Fehler beim Laden der Optionen')
      } finally {
        setLoadingOptions(false)
      }
    }
    
    fetchOptions()
  }, [])
  
  const [results, setResults] = useState<Result[]>(
    prompt?.results?.map((r: any) => ({
      id: r.id,
      typ: r.typ,
      url: r.url || '',
      description: r.description || '',
      fileUrl: r.fileUrl
    })) || [{ typ: 'IMAGE', url: '', description: '' }]
  )
  
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const resultTypeIcons = {
    IMAGE: Image,
    DOCUMENT: FileText,
    VIDEO: Video,
    LANDINGPAGE: Globe
  }

  const addResult = () => {
    if (results.length < 3) {
      setResults([...results, { typ: 'IMAGE', url: '', description: '' }])
    }
  }

  const removeResult = (index: number) => {
    if (results.length > 1) {
      setResults(results.filter((_, i) => i !== index))
    }
  }

  const updateResult = (index: number, field: keyof Result, value: any) => {
    const newResults = [...results]
    newResults[index] = { ...newResults[index], [field]: value }
    setResults(newResults)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages: PromptImage[] = Array.from(files).map(file => ({
        file,
        previewUrl: URL.createObjectURL(file)
      }))
      setPromptImages([...promptImages, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    const newImages = promptImages.filter((_, i) => i !== index)
    if (promptImages[index].previewUrl) {
      URL.revokeObjectURL(promptImages[index].previewUrl!)
    }
    setPromptImages(newImages)
  }

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newVideos: PromptVideo[] = Array.from(files).map(file => ({
        file,
        previewUrl: URL.createObjectURL(file)
      }))
      setPromptVideos([...promptVideos, ...newVideos])
    }
  }

  const removeVideo = (index: number) => {
    const newVideos = promptVideos.filter((_, i) => i !== index)
    if (promptVideos[index].previewUrl) {
      URL.revokeObjectURL(promptVideos[index].previewUrl!)
    }
    setPromptVideos(newVideos)
  }

  const handleAIGenerate = (promptDe: string, promptEn: string) => {
    setFormData({
      ...formData,
      promptDe,
      promptEn
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const formDataToSend = new FormData()
      
      formDataToSend.append('categoryId', formData.categoryId)
      formDataToSend.append('platformId', formData.platformId)
      formDataToSend.append('promptDe', formData.promptDe)
      formDataToSend.append('promptEn', formData.promptEn)
      
      // Process prompt images
      promptImages.forEach((image, index) => {
        if (image.file) {
          formDataToSend.append(`promptImages`, image.file)
        }
        if (image.id) {
          formDataToSend.append(`existingImageIds[${index}]`, image.id)
        }
      })
      
      // Process prompt videos
      promptVideos.forEach((video, index) => {
        if (video.file) {
          formDataToSend.append(`promptVideos`, video.file)
        }
        if (video.id) {
          formDataToSend.append(`existingVideoIds[${index}]`, video.id)
        }
      })
      
      // Process results
      results.forEach((result, index) => {
        formDataToSend.append(`results[${index}][typ]`, result.typ)
        formDataToSend.append(`results[${index}][description]`, result.description || '')
        formDataToSend.append(`results[${index}][url]`, result.url || '')
        
        if (result.id) {
          formDataToSend.append(`results[${index}][id]`, result.id)
        }
        if (result.fileUrl) {
          formDataToSend.append(`results[${index}][fileUrl]`, result.fileUrl)
        }
      })

      const url = prompt ? `/api/prompts/${prompt.id}` : '/api/prompts'
      const method = prompt ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        body: formDataToSend
      })

      const data = await response.json()

      if (response.ok) {
        toast.success(prompt ? 'Prompt aktualisiert!' : 'Prompt erstellt!')
        router.push(`/prompts/${data.id}`)
      } else {
        setError(data.error || 'Ein Fehler ist aufgetreten')
      }
    } catch (error) {
      setError('Ein Fehler ist aufgetreten')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Prompt Details</CardTitle>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAIGenerator(true)}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4 text-purple-600" />
              AI Generator
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="categoryId">Kategorie *</Label>
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => setFormData({...formData, categoryId: value})}
                  disabled={loadingOptions}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder={loadingOptions ? "Lädt..." : "Kategorie wählen"} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platformId">Plattform *</Label>
                <Select
                  value={formData.platformId}
                  onValueChange={(value) => setFormData({...formData, platformId: value})}
                  disabled={loadingOptions}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder={loadingOptions ? "Lädt..." : "Plattform wählen"} />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((platform) => (
                      <SelectItem key={platform.id} value={platform.id}>
                        {platform.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="promptDe">Prompt auf Deutsch *</Label>
              <Textarea
                id="promptDe"
                placeholder="Beschreibe deinen Prompt auf Deutsch..."
                value={formData.promptDe}
                onChange={(e) => setFormData({...formData, promptDe: e.target.value})}
                required
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="promptEn">Prompt auf Englisch *</Label>
              <Textarea
                id="promptEn"
                placeholder="Describe your prompt in English..."
                value={formData.promptEn}
                onChange={(e) => setFormData({...formData, promptEn: e.target.value})}
                required
                rows={4}
              />
            </div>

            {/* Prompt Images Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Bilder für den Prompt (optional)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => imageInputRef.current?.click()}
                  className="gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Bilder hochladen
                </Button>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {promptImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {promptImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        {image.previewUrl ? (
                          <NextImage
                            src={image.previewUrl}
                            alt={`Prompt Bild ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        ) : image.cloudStoragePath ? (
                          <NextImage
                            src={`/api/files/${image.cloudStoragePath}`}
                            alt={`Prompt Bild ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        ) : null}
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Prompt Videos Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Videos für den Prompt (optional)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => videoInputRef.current?.click()}
                  className="gap-2"
                >
                  <Video className="w-4 h-4" />
                  Videos hochladen
                </Button>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={handleVideoUpload}
                  className="hidden"
                />
              </div>

              {promptVideos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {promptVideos.map((video, index) => (
                    <div key={index} className="relative group">
                      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                        {video.previewUrl ? (
                          <video
                            src={video.previewUrl}
                            className="w-full h-full object-cover"
                            controls
                          />
                        ) : video.cloudStoragePath ? (
                          <video
                            src={`/api/files/${video.cloudStoragePath}`}
                            className="w-full h-full object-cover"
                            controls
                          />
                        ) : null}
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeVideo(index)}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Ergebnisse (1-3)</Label>
                {results.length < 3 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addResult}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Ergebnis hinzufügen
                  </Button>
                )}
              </div>

              {results.map((result, index) => {
                const IconComponent = resultTypeIcons[result.typ]
                
                return (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <IconComponent className="w-4 h-4" />
                        Ergebnis {index + 1}
                      </h4>
                      {results.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeResult(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Typ</Label>
                        <Select
                          value={result.typ}
                          onValueChange={(value: any) => updateResult(index, 'typ', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="IMAGE">Bild</SelectItem>
                            <SelectItem value="DOCUMENT">Dokument</SelectItem>
                            <SelectItem value="VIDEO">Video</SelectItem>
                            <SelectItem value="LANDINGPAGE">Landingpage</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Beschreibung</Label>
                        <Input
                          placeholder="Beschreibung des Ergebnisses..."
                          value={result.description || ''}
                          onChange={(e) => updateResult(index, 'description', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mt-4 space-y-4">
                      <div className="space-y-2">
                        <Label>URL (optional)</Label>
                        <div className="relative">
                          <Link2 className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            placeholder="https://example.com"
                            value={result.url || ''}
                            onChange={(e) => updateResult(index, 'url', e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            <div className="flex gap-4 pt-6">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="bg-purple-600 hover:bg-purple-700 px-8"
              >
                {isLoading ? 'Speichern...' : (prompt ? 'Aktualisieren' : 'Erstellen')}
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => router.back()}
              >
                Abbrechen
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <AIPromptGenerator
        open={showAIGenerator}
        onOpenChange={setShowAIGenerator}
        onGenerate={handleAIGenerate}
        platforms={platforms}
      />
    </motion.div>
  )
}
