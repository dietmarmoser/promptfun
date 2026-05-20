
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Trash2, Plus, Laptop } from 'lucide-react'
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface Platform {
  id: string
  name: string
  _count?: {
    prompts: number
  }
}

export default function PlatformsGrid() {
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [newPlatformName, setNewPlatformName] = useState('')
  const [deletePlatform, setDeletePlatform] = useState<Platform | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchPlatforms()
  }, [])

  const fetchPlatforms = async () => {
    try {
      const response = await fetch('/api/admin/platforms')
      if (!response.ok) throw new Error('Failed to fetch platforms')
      const data = await response.json()
      setPlatforms(data)
    } catch (error) {
      toast.error('Fehler beim Laden der Plattformen')
    } finally {
      setLoading(false)
    }
  }

  const handleAddPlatform = async () => {
    if (!newPlatformName.trim()) {
      toast.error('Bitte einen Namen eingeben')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/admin/platforms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newPlatformName.trim() })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error)
      }

      toast.success('Plattform erfolgreich erstellt')
      setShowAddDialog(false)
      setNewPlatformName('')
      fetchPlatforms()
    } catch (error: any) {
      toast.error(error.message || 'Fehler beim Erstellen der Plattform')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeletePlatform = async () => {
    if (!deletePlatform) return

    try {
      const response = await fetch(`/api/admin/platforms/${deletePlatform.id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error)
      }

      toast.success('Plattform erfolgreich gelöscht')
      setDeletePlatform(null)
      fetchPlatforms()
    } catch (error: any) {
      toast.error(error.message || 'Fehler beim Löschen der Plattform')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <p className="text-muted-foreground">Lädt...</p>
      </div>
    )
  }

  return (
    <>
      <div className="mb-6">
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-orange-500 hover:bg-orange-600 gap-2"
        >
          <Plus className="h-4 w-4" />
          Neue Plattform
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {platforms.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Laptop className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Keine Plattformen gefunden</p>
            </CardContent>
          </Card>
        ) : (
          platforms.map((platform) => (
            <Card key={platform.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                    {platform._count && (
                      <CardDescription className="mt-1">
                        {platform._count.prompts} Prompt{platform._count.prompts !== 1 ? 's' : ''}
                      </CardDescription>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletePlatform(platform)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>

      {/* Add Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Neue Plattform erstellen</DialogTitle>
            <DialogDescription>
              Füge eine neue Plattform hinzu, auf der Prompts ausgeführt werden können.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="platformName">Plattformname</Label>
              <Input
                id="platformName"
                placeholder="z.B. ChatGPT, Midjourney, Claude..."
                value={newPlatformName}
                onChange={(e) => setNewPlatformName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isSubmitting) {
                    handleAddPlatform()
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Abbrechen
            </Button>
            <Button 
              onClick={handleAddPlatform} 
              disabled={isSubmitting}
              className="bg-orange-500 hover:bg-orange-600"
            >
              {isSubmitting ? 'Erstellen...' : 'Erstellen'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletePlatform} onOpenChange={() => setDeletePlatform(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Plattform löschen?</AlertDialogTitle>
            <AlertDialogDescription>
              Bist du sicher, dass du die Plattform &quot;{deletePlatform?.name}&quot; löschen möchtest?
              {deletePlatform?._count && deletePlatform._count.prompts > 0 && (
                <span className="block mt-2 text-red-600 font-medium">
                  Achtung: Diese Plattform wird in {deletePlatform._count.prompts} Prompt{deletePlatform._count.prompts !== 1 ? 's' : ''} verwendet.
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeletePlatform}
              className="bg-red-600 hover:bg-red-700"
            >
              Löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
