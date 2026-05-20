
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import PromptForm from '@/components/prompt-form'

export default async function EditPromptPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/auth/login')
  }

  const prompt = await prisma.prompt.findUnique({
    where: { id: params.id },
    include: {
      results: true,
      images: true,
      videos: true
    }
  })

  if (!prompt) {
    notFound()
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
          Prompt bearbeiten
        </h1>
        <p className="text-gray-600">
          Aktualisiere deinen Prompt und seine Ergebnisse
        </p>
      </div>
      
      <PromptForm prompt={prompt} />
    </div>
  )
}
