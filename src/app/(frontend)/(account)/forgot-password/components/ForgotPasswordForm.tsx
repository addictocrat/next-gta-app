'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import SubmitButton from '@/components/CustomerForm/SubmitButton'
import { Input } from '@/components/CustomerForm/Input'
import { FormContainer } from '@/components/CustomerForm/FormContainer'
import { ForgotPassword } from '../actions/forgotPassword'
import { Link } from '@payloadcms/ui'
import { Response } from '../../create-account/actions/create'

export default function ForgotPasswordForm(): React.ReactElement {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email') as string

    setLoading(false)

    const result: Response = await ForgotPassword({ email })
    if (result.success) {
      router.push(
        `/login?message=${encodeURIComponent('Password reset email sent. Check your inbox.')}`,
      )
    } else {
      setError(result.error || 'An error occurred. Please try again.')
    }
  }
  return (
    <FormContainer heading="Forgot Password?">
      <div className={`flex flex-col gap-4`}>
        <form onSubmit={handleSubmit} className={`flex flex-col gap-4`}>
          <p>
            Enter an email address associated with your account and we&apos;ll send you a link to
            reset your password.
          </p>
          <Input label="Email Address" name="email" type="email" />
          {error && <div className="text-red-400">{error}</div>}
          <SubmitButton text="Send Reset Email" loading={loading} />
          <div className="my-4">
            <p className="text-sm text-gray-600">
              <Link href="/login" className="text-emerald-950 hover:underline">
                Back to login page
              </Link>
            </p>
          </div>
        </form>
      </div>
    </FormContainer>
  )
}
