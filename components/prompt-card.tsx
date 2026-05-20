
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eye, Calendar, User, FileText } from 'lucide-react'

interface PromptCardProps {
  prompt: any
  showCreator?: boolean
}

export default function PromptCard({ prompt, showCreator = true }: PromptCardProps) {
  const resultCount = prompt?.results?.length || 0

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(137, 208, 68, 0.3)' }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all border-green-200 shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-green-900">
                {prompt?.category?.name || 'Keine Kategorie'}
              </h3>
              <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-300">
                {prompt?.platform?.name || 'Keine Plattform'}
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-green-800 text-sm mb-4 line-clamp-3">
            {prompt.promptDe}
          </p>
          
          <div className="flex items-center justify-between text-xs text-green-700 mb-4">
            {showCreator && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{prompt?.creator?.name || 'Unbekannt'}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date(prompt.createdAt).toLocaleDateString('de-DE')}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm text-green-700">
              <FileText className="w-4 h-4" />
              <span>{resultCount} Ergebnis{resultCount !== 1 ? 'se' : ''}</span>
            </div>
            
            <Link href={`/prompts/${prompt.id}`}>
              <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-800 hover:bg-green-50">
                <Eye className="w-4 h-4 mr-1" />
                Ansehen
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
