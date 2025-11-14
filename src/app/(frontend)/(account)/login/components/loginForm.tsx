'use client'

import React, { ReactElement, useState } from 'react'
import { useRouter } from 'next/navigation'
import SubmitButton from '@/components/CustomerForm/SubmitButton'
import { Input } from '@/components/CustomerForm/Input'
import { login } from '../../login/actions/login'
import { Response } from '../../create-account/actions/create'
import Link from 'next/link'
import { FormContainer } from '@/components/CustomerForm/FormContainer'

export default function LoginForm(): ReactElement {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const result: Response = await login({ email, password })

    setLoading(false)

    if (result.success) {
      router.push('/')
    } else {
      setError(result.error || 'An unknown error occurred')
    }
  }

  return (
    <FormContainer heading="Login">
      <form onSubmit={handleSubmit} className={`flex flex-col gap-4`}>
        <Input label="Email" name="email" type="email" required />
        <Input label="Password" name="password" type="password" required />
        {error && <p className={`text-red-500`}>{error}</p>}
        <SubmitButton loading={loading} text="Login" />

        <div className="mt-4">
          <p className={`text-sm `}>
            Don&apos;t have an account?{' '}
            <Link href="/create-account" className={`text-emerald-950 font-bold`}>
              Sign Up
            </Link>
          </p>
          <p className={`text-sm mt-4`}>
            <Link href="/forgot-password" className={`text-emerald-950 font-bold`}>
              Forgot Password?
            </Link>
          </p>
        </div>
      </form>
    </FormContainer>
  )
}
