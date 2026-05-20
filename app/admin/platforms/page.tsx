
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Pencil, Trash2, Layers } from 'lucide-react'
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
  _count: {
    prompts: number
  }
}

export default function PlatformsManagementPage() {
  const router = useRouter()
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [loading, setLoading] = useState(true)
  const [newPlatformName, setNewPlatformName] = useState('')
  const [editingPlatform, setEditingPlatform] = useState<Platform | null>(null)
  const [editName, setEditName] = useState('')
  const [deletePlatform, setDeletePlatform] = useState<Platform | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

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
      toast.error('Bitte geben Sie einen Plattform-Namen ein')
      return
    }

    try {
      const response = await fetch('/api/admin/platforms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newPlatformName })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error)
      }

      toast.success('Plattform erfolgreich hinzugefügt')
      setNewPlatformName('')
      setIsAddDialogOpen(false)
      fetchPlatforms()
    } catch (error: any) {
      toast.error(error.message || 'Fehler beim Hinzufügen der Plattform')
    }
  }

  const handleUpdatePlatform = async () => {
    if (!editingPlatform || !editName.trim()) return

    try {
      const response = await fetch(`/api/admin/platforms/${editingPlatform.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error)
      }

      toast.success('Plattform erfolgreich aktualisiert')
      setEditingPlatform(null)
      setEditName('')
      fetchPlatforms()
    } catch (error: any) {
      toast.error(error.message || 'Fehler beim Aktualisieren der Plattform')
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
      <div className="container mx-auto px-4 py-8">
        <p>Lädt...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Plattformen verwalten
          </h1>
          <p className="text-muted-foreground">Plattformen für Prompts hinzufügen und verwalten</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Neue Plattform
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <Card key={platform.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-pink-600" />
                  <CardTitle className="text-lg">{platform.name}</CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setEditingPlatform(platform)
                      setEditName(platform.name)
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletePlatform(platform)}
                    disabled={platform._count.prompts > 0}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardDescription>
                {platform._count.prompts} Prompt{platform._count.prompts !== 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Add Platform Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Neue Plattform hinzufügen</DialogTitle>
            <DialogDescription>
              Erstellen Sie eine neue Plattform für Prompts.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Plattform-Name</Label>
              <Input
                id="platform-name"
                value={newPlatformName}
                onChange={(e) => setNewPlatformName(e.target.value)}
                placeholder="z.B. ChatGPT"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Abbrechen
            </Button>
            <Button onClick={handleAddPlatform}>Hinzufügen</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Platform Dialog */}
      <Dialog open={!!editingPlatform} onOpenChange={() => setEditingPlatform(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Plattform bearbeiten</DialogTitle>
            <DialogDescription>
              Ändern Sie den Namen der Plattform.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-platform-name">Plattform-Name</Label>
              <Input
                id="edit-platform-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingPlatform(null)}>
              Abbrechen
            </Button>
            <Button onClick={handleUpdatePlatform}>Speichern</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletePlatform} onOpenChange={() => setDeletePlatform(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Plattform löschen?</AlertDialogTitle>
            <AlertDialogDescription>
              Sind Sie sicher, dass Sie die Plattform &quot;{deletePlatform?.name}&quot; löschen möchten?
              Diese Aktion kann nicht rückgängig gemacht werden.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeletePlatform}>Löschen</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
