
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PromptCard from '@/components/prompt-card'
import { Plus, TrendingUp, Users, Sparkles } from 'lucide-react'

interface DashboardClientProps {
  userPrompts: any[]
  totalPrompts: number
  userName: string
}

export default function DashboardClient({ userPrompts, totalPrompts, userName }: DashboardClientProps) {
  const userPromptCount = userPrompts?.length || 0

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold mb-4 text-black">
          Willkommen zurück, {userName}!
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Verwalte deine kreativen Prompts und entdecke neue Inspirationen
        </p>
        <Link href="/prompts/new">
          <Button className="bg-black hover:bg-gray-800 text-white px-6 py-3 text-lg">
            <Plus className="w-5 h-5 mr-2" />
            Neuen Prompt erstellen
          </Button>
        </Link>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        className="grid md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-white border-gray-200 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-black">
              <Sparkles className="w-5 h-5" />
              Meine Prompts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-black">{userPromptCount}</p>
            <p className="text-sm text-gray-600">Erstellt von dir</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-black">
              <TrendingUp className="w-5 h-5" />
              Gesamt Prompts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-black">{totalPrompts}</p>
            <p className="text-sm text-gray-600">In der Community</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-black">
              <Users className="w-5 h-5" />
              Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/prompts">
              <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
                Alle Prompts erkunden
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Prompts */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Deine neuesten Prompts</h2>
          <Link href="/prompts">
            <Button variant="outline">Alle anzeigen</Button>
          </Link>
        </div>

        {userPrompts?.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userPrompts.map((prompt, index) => (
              <motion.div
                key={prompt.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <PromptCard prompt={prompt} showCreator={false} />
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center bg-gradient-to-br from-gray-50 to-gray-100">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2 text-gray-700">Noch keine Prompts erstellt</h3>
            <p className="text-gray-600 mb-4">
              Erstelle deinen ersten Prompt und teile deine kreativen Ideen!
            </p>
            <Link href="/prompts/new">
              <Button className="bg-black hover:bg-gray-800 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Ersten Prompt erstellen
              </Button>
            </Link>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
