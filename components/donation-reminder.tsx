
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Coffee, X, Heart } from 'lucide-react'
import Link from 'next/link'

export default function DonationReminder() {
  const [showReminder, setShowReminder] = useState(false)
  const [hasShownToday, setHasShownToday] = useState(false)

  useEffect(() => {
    // Check if reminder was already shown today
    const lastShown = localStorage.getItem('donationReminderLastShown')
    const today = new Date().toDateString()
    
    if (lastShown === today) {
      setHasShownToday(true)
      return
    }

    // Set up beforeunload event listener
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasShownToday && !showReminder) {
        setShowReminder(true)
        // Save that we showed it today
        localStorage.setItem('donationReminderLastShown', today)
        setHasShownToday(true)
        
        // Show browser's built-in dialog
        e.preventDefault()
        e.returnValue = 'Einen Moment noch! ☕ Möchten Sie PromptFun mit einem kleinen Kaffee unterstützen?'
        return e.returnValue
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [hasShownToday, showReminder])

  const handleClose = () => {
    setShowReminder(false)
    const today = new Date().toDateString()
    localStorage.setItem('donationReminderLastShown', today)
    setHasShownToday(true)
  }

  return (
    <AnimatePresence>
      {showReminder && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Modal */}
            <motion.div
              className="max-w-md w-full"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <Card className="bg-white shadow-2xl border-0">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Coffee className="w-6 h-6 text-orange-500" />
                      <h3 className="text-lg font-semibold">Einen Moment noch!</h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClose}
                      className="text-gray-400 hover:text-gray-600 -mt-2 -mr-2"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div className="text-4xl">☕</div>
                    <p className="text-gray-600">
                      Gefällt Ihnen PromptFun? Eine kleine Spende würde uns sehr helfen, 
                      die Plattform weiterzuentwickeln und zu verbessern.
                    </p>
                    
                    <div className="flex gap-3">
                      <Link href="/donate" className="flex-1" onClick={handleClose}>
                        <Button className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600">
                          <Heart className="w-4 h-4 mr-2" />
                          Kaffee spenden
                        </Button>
                      </Link>
                      <Button variant="outline" onClick={handleClose} className="flex-1">
                        Vielleicht später
                      </Button>
                    </div>
                    
                    <p className="text-xs text-gray-400">
                      💝 Jede Spende ist freiwillig und hilft uns sehr!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
