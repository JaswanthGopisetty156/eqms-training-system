'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export default function TestPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Test Navigation</h1>
        <div className="space-y-4">
          <Button onClick={() => router.push('/login')}>
            Go to Login
          </Button>
          <Button onClick={() => router.push('/dashboard')}>
            Go to Dashboard
          </Button>
          <Button onClick={() => window.location.href = '/dashboard'}>
            Force Navigate to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}