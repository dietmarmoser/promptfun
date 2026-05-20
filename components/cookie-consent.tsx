
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Cookie, X } from 'lucide-react'
import Link from 'next/link'

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  
  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setShowBanner(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [])
  
  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    localStorage.setItem('cookie-consent-date', new Date().toISOString())
    setShowBanner(false)
  }
  
  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    localStorage.setItem('cookie-consent-date', new Date().toISOString())
    setShowBanner(false)
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-purple-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <Cookie className="w-8 h-8 text-purple-600" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    🍪 Cookie-Einstellungen
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Wir verwenden Cookies, um Ihnen ein optimales Erlebnis zu bieten und unsere Website zu verbessern. 
                    Durch die Nutzung unserer Website stimmen Sie der Verwendung von Cookies gemäß unserer{' '}
                    <Link href="/datenschutz" className="text-purple-600 hover:underline font-medium">
                      Datenschutzerklärung
                    </Link>
                    {' '}zu. Diese Cookies helfen uns, die Funktionalität der Website zu gewährleisten und Ihre Präferenzen zu speichern.
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={handleAccept}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      Alle akzeptieren
                    </Button>
                    <Button 
                      onClick={handleDecline}
                      variant="outline"
                      className="border-purple-600 text-purple-600 hover:bg-purple-50"
                    >
                      Nur notwendige
                    </Button>
                    <Link href="/datenschutz">
                      <Button variant="ghost" className="text-purple-600">
                        Mehr erfahren
                      </Button>
                    </Link>
                  </div>
                </div>
                
                <button
                  onClick={handleDecline}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Banner schließen"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
