
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import PromptForm from '@/components/prompt-form'

export default async function NewPromptPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/auth/login')
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
          Neuen Prompt erstellen
        </h1>
        <p className="text-gray-600">
          Teile deinen kreativen Prompt und die Ergebnisse mit der Community
        </p>
      </div>
      
      <PromptForm />
    </div>
  )
}
