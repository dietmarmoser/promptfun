
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Coffee, Home, Plus, List, User, LogOut, Shield } from 'lucide-react'

export default function Navigation() {
  const { data: session, status } = useSession() || {}
  const isAdmin = session?.user && (session.user as any).isAdmin

  if (status === 'loading') {
    return (
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-200">
        <div className="container max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <Link href="/" className="flex items-center">
                <Image 
                  src="/logo.png" 
                  alt="PromptFun Logo" 
                  width={300} 
                  height={90}
                  className="h-12 w-auto md:h-14"
                  priority
                />
              </Link>
              <span className="text-xs text-green-700">Ein Service von <a href="https://sellerfun.de" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-lime-600 font-semibold">sellerfun.de</a></span>
            </div>
            <div className="w-20 h-10 bg-green-100 animate-pulse rounded"></div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-200 shadow-sm">
      <div className="container max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <Link href="/" className="flex items-center">
              <Image 
                src="/logo.png" 
                alt="PromptFun Logo" 
                width={500} 
                height={150}
                className="h-20 w-auto md:h-24"
                priority
              />
            </Link>
            <span className="text-xs text-green-700">Ein Service von <a href="https://sellerfun.de" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-lime-600 transition-colors font-semibold">sellerfun.de</a></span>
          </div>
          
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2 text-black hover:text-gray-700 hover:bg-gray-50">
                    <Home className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/prompts/new">
                  <Button variant="ghost" size="sm" className="gap-2 text-black hover:text-gray-700 hover:bg-gray-50">
                    <Plus className="w-4 h-4" />
                    Neuer Prompt
                  </Button>
                </Link>
                <Link href="/prompts">
                  <Button variant="ghost" size="sm" className="gap-2 text-black hover:text-gray-700 hover:bg-gray-50">
                    <List className="w-4 h-4" />
                    Alle Prompts
                  </Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm" className="gap-2 text-green-700 border-green-600 hover:bg-green-50 hover:text-green-900">
                      <Shield className="w-4 h-4" />
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/donate">
                  <Button variant="outline" size="sm" className="gap-2 text-yellow-700 border-yellow-600 hover:bg-yellow-50 hover:text-yellow-900">
                    <Coffee className="w-4 h-4" />
                    Kaffee spenden
                  </Button>
                </Link>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-black">Hallo, {session.user?.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="gap-2 text-black hover:text-gray-700 hover:bg-gray-50"
                  >
                    <LogOut className="w-4 h-4" />
                    Abmelden
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link href="/prompts">
                  <Button variant="ghost" size="sm" className="gap-2 text-black hover:text-gray-700 hover:bg-gray-50">
                    <List className="w-4 h-4" />
                    Alle Prompts
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="text-black hover:text-gray-700 hover:bg-gray-50">
                    Anmelden
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white shadow-md">
                    Registrieren
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
