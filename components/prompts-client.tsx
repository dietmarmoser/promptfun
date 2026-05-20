
'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PromptCard from '@/components/prompt-card'
import { Search, Filter, Plus, Lock, LogIn } from 'lucide-react'
import Link from 'next/link'

interface PromptsClientProps {
  prompts: any[]
  platforms: { id: string, name: string }[]
  currentUserId: string
  isLoggedIn: boolean
}

export default function PromptsClient({ prompts, platforms, currentUserId, isLoggedIn }: PromptsClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [search, setSearch] = useState(searchParams?.get('search') || '')
  const [platform, setPlatform] = useState(searchParams?.get('platform') || 'alle')
  
  // Limit visible prompts for non-logged-in users
  const FREE_LIMIT = 20
  const visiblePrompts = isLoggedIn ? prompts : prompts.slice(0, FREE_LIMIT)
  const blurredPrompts = !isLoggedIn && prompts.length > FREE_LIMIT ? prompts.slice(FREE_LIMIT) : []

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (platform && platform !== 'alle') params.set('platform', platform)
    
    router.push(`/prompts?${params.toString()}`)
  }

  const handleReset = () => {
    setSearch('')
    setPlatform('alle')
    router.push('/prompts')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
          Alle Prompts
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Entdecke kreative Prompts aus der Community
        </p>
        {isLoggedIn ? (
          <Link href="/prompts/new">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3">
              <Plus className="w-5 h-5 mr-2" />
              Neuen Prompt erstellen
            </Button>
          </Link>
        ) : (
          <Link href="/auth/login">
            <Button className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white px-6 py-3">
              <LogIn className="w-5 h-5 mr-2" />
              Anmelden & Prompts erstellen
            </Button>
          </Link>
        )}
      </motion.div>

      {/* Search and Filter */}
      <motion.div 
        className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Suche nach Thema oder Prompt-Inhalt..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>
          </div>
          
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger className="md:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alle">Alle Plattformen</SelectItem>
              {platforms.map((plat) => (
                <SelectItem key={plat.id} value={plat.id}>
                  {plat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <div className="flex gap-2">
            <Button onClick={handleSearch} className="bg-purple-600 hover:bg-purple-700">
              Suchen
            </Button>
            <Button variant="outline" onClick={handleReset}>
              Zurücksetzen
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Results */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">
            {prompts?.length || 0} Prompt{(prompts?.length || 0) !== 1 ? 's' : ''} gefunden
          </h2>
          {!isLoggedIn && prompts.length > FREE_LIMIT && (
            <div className="text-sm text-gray-600">
              {FREE_LIMIT} von {prompts.length} sichtbar
            </div>
          )}
        </div>

        {prompts?.length > 0 ? (
          <div className="space-y-8">
            {/* Visible Prompts */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visiblePrompts.map((prompt, index) => (
                <motion.div
                  key={prompt.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * index }}
                >
                  <PromptCard prompt={prompt} showCreator={true} />
                </motion.div>
              ))}
            </div>

            {/* Blurred Prompts + Login Call-to-Action */}
            {blurredPrompts.length > 0 && (
              <div className="relative">
                {/* Login Banner */}
                <div className="relative z-10 mb-8">
                  <Alert className="bg-gradient-to-r from-purple-50 to-orange-50 border-purple-200">
                    <Lock className="w-5 h-5 text-purple-600" />
                    <AlertDescription className="ml-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-purple-900 mb-1">
                            Melde dich an, um alle {prompts.length} Prompts zu sehen
                          </p>
                          <p className="text-sm text-gray-600">
                            Erstelle eigene Prompts, teile sie mit der Community und erhalte Zugriff auf alle Inhalte!
                          </p>
                        </div>
                        <Link href="/auth/login">
                          <Button className="bg-purple-600 hover:bg-purple-700 ml-4">
                            <LogIn className="w-4 h-4 mr-2" />
                            Jetzt anmelden
                          </Button>
                        </Link>
                      </div>
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Blurred Prompts */}
                <div className="relative">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 blur-sm pointer-events-none select-none">
                    {blurredPrompts.slice(0, 9).map((prompt, index) => (
                      <motion.div
                        key={prompt.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 * (index + visiblePrompts.length) }}
                      >
                        <PromptCard prompt={prompt} showCreator={true} />
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white pointer-events-none" />
                </div>
              </div>
            )}
          </div>
        ) : (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Keine Prompts gefunden</h3>
            <p className="text-gray-600 mb-4">
              Versuche andere Suchbegriffe oder Filter
            </p>
            <Button variant="outline" onClick={handleReset}>
              Filter zurücksetzen
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
