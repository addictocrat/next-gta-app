'use client'

import React, { ReactElement, useState } from 'react'
import { useRouter } from 'next/navigation'
import SubmitButton from '@/components/CustomerForm/SubmitButton'
import { Input } from '@/components/CustomerForm/Input'
import { FormContainer } from '@/components/CustomerForm/FormContainer'
import { resetPassword } from '../actions/resetPassword'
import { Response } from '../../create-account/actions/create'
import { Link } from '@payloadcms/ui'

export default function ResetPasswordForm({ token }: { token: string }): ReactElement {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    setLoading(true)
    setError(null)
    const formData = new FormData(event.currentTarget)
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    const result: Response = await resetPassword({ token, password })

    setLoading(false)
    if (result.error) {
      setError(result.error || 'An error occurred')
    } else {
      router.push(
        `/login?message=${encodeURIComponent('Password reset successfully! Please log in.')}`,
      )
    }
  }

  return (
    <FormContainer heading="Reset your password">
      <div className="w-full ">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input label="Password" name="password" type="password" />
          <Input label="Confirm password" name="confirmPassword" type="password" />
          {error && <div className="text-red-500">{error}</div>}
          <SubmitButton loading={loading} text="Reset Password" />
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
