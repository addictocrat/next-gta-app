'use client'

import { ForgotPassword } from '../../(account)/forgot-password/actions/forgotPassword'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { logout } from '../actions/logout'
import { redirect } from 'next/navigation'
import { Spinner } from '@/components/ui/spinner'

export const ResetPasswordButton = ({ email }: { email: string }) => {
  const [clicked, setClicked] = useState(false)
  const [loading, setLoading] = useState(false)
  //   const [error, setError] = useState<string | null>(null)

  const handleClick = async () => {
    setLoading(true)

    await ForgotPassword({ email })
    setClicked(true)
    setLoading(false)
    await logout()
    redirect(`/login?message=${encodeURIComponent('Password reset link sent! Check your email.')}`)
  }

  return (
    <div className="flex flex-col gap-2">
      <span
        onClick={handleClick}
        // disabled={clicked}
        // type="button"
        className={`   text-emerald-950  
    flex  gap-4
    ${!clicked ? 'cursor-pointer ' : 'cursor-not-allowed opacity-50'}`}
      >
        {!clicked ? 'Reset Password' : 'Reset Link Sent'}
        {loading && <Spinner className={`animate-spin ${loading ? 'inline-block' : 'hidden'}`} />}
      </span>

      {clicked && (
        <div className="text-sm text-emerald-950 text-red-500">
          <p>Check your email for instructions.</p>
        </div>
      )}
      {/* {error && <div className="text-sm text-red-500">{error}</div>} */}
    </div>
  )
}
