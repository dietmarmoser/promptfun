
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2, FileText, User } from 'lucide-react'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface Prompt {
  id: string
  promptDe: string
  promptEn: string
  createdAt: string
  creator: {
    id: string
    name: string | null
    email: string
  }
  category: {
    id: string
    name: string
  }
  platform: {
    id: string
    name: string
  }
  _count: {
    results: number
  }
}

export default function AdminPromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)
  const [deletePrompt, setDeletePrompt] = useState<Prompt | null>(null)

  useEffect(() => {
    fetchPrompts()
  }, [])

  const fetchPrompts = async () => {
    try {
      const response = await fetch('/api/admin/prompts')
      if (!response.ok) throw new Error('Failed to fetch prompts')
      const data = await response.json()
      setPrompts(data)
    } catch (error) {
      toast.error('Fehler beim Laden der Prompts')
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePrompt = async () => {
    if (!deletePrompt) return

    try {
      const response = await fetch(`/api/admin/prompts/${deletePrompt.id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error)
      }

      toast.success('Prompt erfolgreich gelöscht')
      setDeletePrompt(null)
      fetchPrompts()
    } catch (error: any) {
      toast.error(error.message || 'Fehler beim Löschen des Prompts')
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Lädt...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Prompts verwalten
        </h1>
        <p className="text-muted-foreground">Alle Prompts anzeigen und löschen</p>
      </div>

      <div className="space-y-4">
        {prompts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Keine Prompts gefunden</p>
            </CardContent>
          </Card>
        ) : (
          prompts.map((prompt) => (
            <Card key={prompt.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{prompt.category.name}</Badge>
                      <Badge variant="outline">{prompt.platform.name}</Badge>
                    </div>
                    <CardDescription className="text-sm flex items-center gap-2 mb-2">
                      <User className="h-3 w-3" />
                      {prompt.creator.name || prompt.creator.email} • {prompt._count.results} Ergebnis{prompt._count.results !== 1 ? 'se' : ''}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletePrompt(prompt)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-1">🇩🇪 Deutsch:</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {prompt.promptDe}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">🇬🇧 English:</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {prompt.promptEn}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletePrompt} onOpenChange={() => setDeletePrompt(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Prompt löschen?</AlertDialogTitle>
            <AlertDialogDescription>
              Sind Sie sicher, dass Sie diesen Prompt löschen möchten?
              Diese Aktion kann nicht rückgängig gemacht werden. Alle zugehörigen Ergebnisse werden ebenfalls gelöscht.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeletePrompt} className="bg-red-600">
              Löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
