
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Sparkles, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface AIPromptGeneratorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onGenerate: (promptDe: string, promptEn: string) => void
  platforms?: { id: string; name: string }[]
}

export default function AIPromptGenerator({
  open,
  onOpenChange,
  onGenerate,
  platforms = []
}: AIPromptGeneratorProps) {
  const [formData, setFormData] = useState({
    topic: '',
    targetAudience: '',
    purpose: '',
    platform: ''
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!formData.topic || !formData.purpose) {
      toast.error('Bitte fülle mindestens Thema und Zweck aus')
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to generate prompt')
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let partialRead = ''

      while (reader) {
        const { done, value } = await reader.read()
        if (done) break

        partialRead += decoder.decode(value, { stream: true })
        let lines = partialRead.split('\n')
        partialRead = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            if (data === '[DONE]') {
              return
            }

            try {
              const parsed = JSON.parse(data)
              if (parsed.status === 'processing') {
                // Show progress
              } else if (parsed.status === 'completed') {
                const result = parsed.result
                onGenerate(result.promptDe, result.promptEn)
                toast.success('Prompts erfolgreich generiert!')
                onOpenChange(false)
                setFormData({ topic: '', targetAudience: '', purpose: '', platform: '' })
                return
              } else if (parsed.status === 'error') {
                throw new Error(parsed.message || 'Generation failed')
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error) {
      console.error('Error generating prompt:', error)
      toast.error('Fehler beim Generieren der Prompts')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            AI Prompt Generator
          </DialogTitle>
          <DialogDescription>
            Lass dir von unserer KI helfen, den perfekten Prompt zu erstellen. Fülle die Felder aus und wir generieren einen optimierten Prompt auf Deutsch und Englisch.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Thema *</Label>
            <Input
              id="topic"
              placeholder="z.B. Produktbeschreibung für Sportschuhe"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              disabled={isGenerating}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAudience">Zielgruppe (optional)</Label>
            <Input
              id="targetAudience"
              placeholder="z.B. Junge Erwachsene 18-30 Jahre"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              disabled={isGenerating}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="purpose">Zweck *</Label>
            <Textarea
              id="purpose"
              placeholder="z.B. Erstelle eine verkaufsfördernde Produktbeschreibung, die die Features hervorhebt"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              disabled={isGenerating}
              rows={3}
            />
          </div>

          {platforms.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="platform">Plattform (optional)</Label>
              <select
                id="platform"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                disabled={isGenerating}
              >
                <option value="">Keine Auswahl</option>
                {platforms.map((platform) => (
                  <option key={platform.id} value={platform.name}>
                    {platform.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isGenerating}
          >
            Abbrechen
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="bg-purple-600 hover:bg-purple-700"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generiert...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Prompts generieren
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
