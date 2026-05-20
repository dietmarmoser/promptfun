
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Coffee, Heart, Star, Gift } from 'lucide-react'
import { toast } from 'sonner'

const PRESET_AMOUNTS = [
  { amount: 2, label: '☕ Ein Kaffee', icon: Coffee },
  { amount: 5, label: '❤️ Ein großer Kaffee', icon: Heart },
  { amount: 10, label: '⭐ Premium Support', icon: Star },
  { amount: 25, label: '🎁 Großzügige Spende', icon: Gift }
]

export default function DonateClient() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [isCustom, setIsCustom] = useState(false)

  const handlePresetClick = (amount: number) => {
    setSelectedAmount(amount)
    setIsCustom(false)
    setCustomAmount('')
  }

  const handleCustomAmount = () => {
    const amount = parseFloat(customAmount)
    if (amount && amount > 0) {
      setSelectedAmount(amount)
      setIsCustom(true)
    }
  }

  const handleDonate = () => {
    if (!selectedAmount || selectedAmount <= 0) {
      toast.error('Bitte wählen Sie einen Betrag aus')
      return
    }

    // In a real implementation, you would integrate with a payment processor like Stripe
    toast.success(`Vielen Dank für Ihre Spende von ${selectedAmount.toFixed(2)}€! 🎉`)
    
    // Reset form
    setSelectedAmount(null)
    setCustomAmount('')
    setIsCustom(false)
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
          Kaffee spenden ☕
        </h1>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          PromptFun ist ein kostenloses Projekt, das durch die Unterstützung der Community am Leben gehalten wird. 
          Jede Spende hilft uns, die Plattform zu verbessern und neue Features zu entwickeln.
        </p>
      </motion.div>

      {/* Donation Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 text-red-500" />
              Pay What You Want
            </CardTitle>
            <p className="text-gray-600">
              Wählen Sie einen Betrag, der zu Ihnen passt
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Preset Amounts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRESET_AMOUNTS.map((preset) => {
                const IconComponent = preset.icon
                const isSelected = !isCustom && selectedAmount === preset.amount
                
                return (
                  <Button
                    key={preset.amount}
                    variant={isSelected ? "default" : "outline"}
                    className={`p-6 h-auto flex flex-col gap-2 ${
                      isSelected ? 'bg-purple-600 hover:bg-purple-700' : 'hover:bg-purple-50'
                    }`}
                    onClick={() => handlePresetClick(preset.amount)}
                  >
                    <IconComponent className="w-6 h-6" />
                    <span className="font-semibold">{preset.amount}€</span>
                    <span className="text-xs text-center opacity-80">
                      {preset.label}
                    </span>
                  </Button>
                )
              })}
            </div>

            {/* Custom Amount */}
            <div className="space-y-4">
              <div className="text-center">
                <Badge variant="secondary">Oder eigenen Betrag eingeben</Badge>
              </div>
              
              <div className="flex gap-2 max-w-xs mx-auto">
                <div className="relative flex-1">
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    onBlur={handleCustomAmount}
                    className="pr-8"
                    min="0"
                    step="0.01"
                  />
                  <span className="absolute right-3 top-3 text-gray-500 text-sm">€</span>
                </div>
                <Button 
                  variant="outline"
                  onClick={handleCustomAmount}
                  disabled={!customAmount || parseFloat(customAmount) <= 0}
                >
                  OK
                </Button>
              </div>
            </div>

            {/* Selected Amount Display */}
            {selectedAmount && (
              <motion.div 
                className="text-center p-4 bg-purple-50 rounded-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-lg">
                  Ausgewählter Betrag: <span className="font-bold text-purple-600">{selectedAmount.toFixed(2)}€</span>
                </p>
              </motion.div>
            )}

            {/* Donate Button */}
            <Button
              onClick={handleDonate}
              disabled={!selectedAmount || selectedAmount <= 0}
              className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white py-4 text-lg"
              size="lg"
            >
              <Coffee className="w-5 h-5 mr-2" />
              {selectedAmount ? `${selectedAmount.toFixed(2)}€ spenden` : 'Betrag auswählen'}
            </Button>

            {/* Info Text */}
            <div className="text-center text-sm text-gray-600 space-y-2">
              <p>💝 Jede Spende ist freiwillig und hilft uns enorm!</p>
              <p>🔒 Sichere Abwicklung über etablierte Zahlungsanbieter</p>
              <p>📧 Sie erhalten eine Bestätigung per E-Mail</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Thank You Section */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-gradient-to-br from-orange-50 to-pink-50 border-orange-200">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-4 text-orange-700">
              Vielen Dank für Ihre Unterstützung! 🙏
            </h3>
            <p className="text-orange-600 mb-4">
              Ihre Spende fließt direkt in die Weiterentwicklung von PromptFun:
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-white/70 rounded-lg">
                <div className="font-semibold text-orange-700">🚀 Neue Features</div>
                <div className="text-orange-600">Entwicklung innovativer Funktionen</div>
              </div>
              <div className="p-3 bg-white/70 rounded-lg">
                <div className="font-semibold text-orange-700">⚡ Performance</div>
                <div className="text-orange-600">Schnellere Server und bessere Infrastruktur</div>
              </div>
              <div className="p-3 bg-white/70 rounded-lg">
                <div className="font-semibold text-orange-700">🛡️ Sicherheit</div>
                <div className="text-orange-600">Schutz Ihrer Daten und Inhalte</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
