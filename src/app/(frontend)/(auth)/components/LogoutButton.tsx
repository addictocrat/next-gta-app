'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { logout } from '../actions/logout'
import { useRouter } from 'next/navigation'

export const LogoutButton = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleLogout() {
    setLoading(true)
    setError(null)

    const result = await logout()

    setLoading(false)
    if (result.error) {
      setError(result.error || 'An error occurred')
    } else {
      router.push('/login')
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={handleLogout} disabled={loading}>
        {loading ? 'Logging out...' : 'Logout'}
      </Button>
      {error && <div className="text-sm text-red-500">{error}</div>}
    </div>
  )
}
