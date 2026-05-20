
'use client'

import { useState, useEffect } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { UserPlus, Mail, Lock, User, Shield } from 'lucide-react'
import { toast } from 'sonner'

export default function SignupForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    captchaAnswer: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  
  // Generate simple math challenge
  const [mathChallenge, setMathChallenge] = useState({ num1: 0, num2: 0, answer: 0 })
  
  useEffect(() => {
    generateMathChallenge()
  }, [])
  
  const generateMathChallenge = () => {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    setMathChallenge({ num1, num2, answer: num1 + num2 })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwörter stimmen nicht überein')
      setIsLoading(false)
      return
    }
    
    // Validate CAPTCHA
    const userAnswer = parseInt(formData.captchaAnswer)
    if (isNaN(userAnswer) || userAnswer !== mathChallenge.answer) {
      setError('Bitte löse die Rechenaufgabe korrekt')
      generateMathChallenge()
      setFormData({...formData, captchaAnswer: ''})
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Registrierung erfolgreich!')
        // Automatisch anmelden nach erfolgreicher Registrierung
        const result = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false
        })

        if (result?.ok) {
          router.push('/dashboard')
        }
      } else {
        setError(data.error || 'Registrierung fehlgeschlagen')
      }
    } catch (error) {
      setError('Ein Fehler ist aufgetreten')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full bg-white/90 backdrop-blur-sm shadow-xl border-green-200">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-2xl font-bold text-green-600">
          <UserPlus className="w-6 h-6 inline mr-2" />
          Registrieren
        </CardTitle>
        <p className="text-green-700">Erstelle dein PromptFun Konto</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="name" className="text-green-900">Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-green-600" />
              <Input
                id="name"
                type="text"
                placeholder="Dein Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="pl-10 border-green-200 focus:border-green-400 focus:ring-green-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-green-900">E-Mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-green-600" />
              <Input
                id="email"
                type="email"
                placeholder="deine@email.de"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="pl-10 border-green-200 focus:border-green-400 focus:ring-green-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-green-900">Passwort</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-green-600" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                className="pl-10 border-green-200 focus:border-green-400 focus:ring-green-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-green-900">Passwort bestätigen</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-green-600" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required
                className="pl-10 border-green-200 focus:border-green-400 focus:ring-green-400"
              />
            </div>
          </div>

          <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-green-600" />
              <Label htmlFor="captcha" className="text-green-900 font-medium">
                Menschprüfung
              </Label>
            </div>
            <p className="text-sm text-green-700 mb-2">
              Bitte löse diese einfache Rechenaufgabe: <span className="font-bold">{mathChallenge.num1} + {mathChallenge.num2} = ?</span>
            </p>
            <Input
              id="captcha"
              type="number"
              placeholder="Deine Antwort..."
              value={formData.captchaAnswer}
              onChange={(e) => setFormData({...formData, captchaAnswer: e.target.value})}
              required
              className="bg-white"
            />
          </div>

          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            {isLoading ? 'Registrierung läuft...' : 'Konto erstellen'}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-green-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-green-700">Oder</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full border-green-200 hover:bg-green-50"
          onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
          disabled={isLoading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Mit Google registrieren
        </Button>

        <div className="text-center mt-6 pt-4 border-t border-green-200">
          <p className="text-sm text-green-700">
            Bereits ein Konto?{' '}
            <Link href="/auth/login" className="text-green-600 hover:text-green-800 font-medium">
              Jetzt anmelden
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
