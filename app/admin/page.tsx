
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FileText, FolderOpen, Layers, BarChart3 } from 'lucide-react'

async function getStats() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user || !(session.user as any).isAdmin) {
    return null
  }

  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/admin/stats`, {
      cache: 'no-store',
      headers: {
        'Cookie': `next-auth.session-token=${(session as any).sessionToken}`
      }
    })
    
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error('Error fetching stats:', error)
    return null
  }
}

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user || !(session.user as any).isAdmin) {
    redirect('/auth/login')
  }

  const stats = await getStats()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-lime-600 to-yellow-600 bg-clip-text text-transparent mb-2">
          Admin Dashboard
        </h1>
        <p className="text-green-700">Willkommen im Admin-Bereich von PromptFun</p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-900">Benutzer</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">{stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-900">Prompts</CardTitle>
              <FileText className="h-4 w-4 text-lime-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">{stats.totalPrompts}</div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-900">Kategorien</CardTitle>
              <FolderOpen className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">{stats.totalCategories}</div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-900">Plattformen</CardTitle>
              <Layers className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">{stats.totalPlatforms}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Admin Actions */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/categories">
          <Card className="hover:shadow-lg hover:border-green-400 transition-all cursor-pointer border-green-200">
            <CardHeader>
              <FolderOpen className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle className="text-green-900">Kategorien verwalten</CardTitle>
              <CardDescription className="text-green-700">
                Kategorien hinzufügen, bearbeiten oder löschen
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/admin/platforms">
          <Card className="hover:shadow-lg hover:border-lime-400 transition-all cursor-pointer border-green-200">
            <CardHeader>
              <Layers className="h-8 w-8 text-lime-600 mb-2" />
              <CardTitle className="text-green-900">Plattformen verwalten</CardTitle>
              <CardDescription className="text-green-700">
                Plattformen hinzufügen, bearbeiten oder löschen
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/admin/prompts">
          <Card className="hover:shadow-lg hover:border-yellow-400 transition-all cursor-pointer border-green-200">
            <CardHeader>
              <FileText className="h-8 w-8 text-yellow-600 mb-2" />
              <CardTitle className="text-green-900">Prompts verwalten</CardTitle>
              <CardDescription className="text-green-700">
                Alle Prompts anzeigen und löschen
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  )
}
