
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import SignupForm from '@/components/signup-form'

export default async function SignupPage() {
  const session = await getServerSession(authOptions)
  
  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-orange-50 to-pink-50 px-4">
      <div className="w-full max-w-md">
        <SignupForm />
      </div>
    </div>
  )
}
