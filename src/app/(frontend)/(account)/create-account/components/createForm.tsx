'use client'

import React, { ReactElement, useState } from 'react'
import { useRouter } from 'next/navigation'
import { create, Response } from '../actions/create'
import Link from 'next/link'
import { FormContainer } from '@/components/CustomerForm/FormContainer'
import { Input } from '@/components/CustomerForm/Input'
import SubmitButton from '@/components/CustomerForm/SubmitButton'

const avatars = [
  { name: 'Boobie Ike', avatarUrl: 'boobie_ike.svg' },
  { name: 'Brian Heder', avatarUrl: 'brian_heder.svg' },
  { name: 'Cal Hampton', avatarUrl: 'cal_hampton.svg' },
  { name: 'Jason Duval', avatarUrl: 'jason_duval.svg' },
  { name: 'Drequan Priest', avatarUrl: 'drequan_priest.svg' },
  { name: 'Lucia Caminos', avatarUrl: 'lucia_caminos.svg' },
  { name: 'Raul Bautista', avatarUrl: 'raul_bautista.svg' },
  { name: 'Real Dimez', avatarUrl: 'real_dimez.svg' },
]

export default function CreateForm(): ReactElement {
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedAvatar, setSelectedAvatar] = useState<(typeof avatars)[0] | null>(null)

  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string
    const username = formData.get('username') as string

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    // Randomize avatar if none selected
    const avatarToUse = selectedAvatar || avatars[Math.floor(Math.random() * avatars.length)]

    const result: Response = await create({
      email,
      password,
      username,
      avatarUrl: avatarToUse.avatarUrl,
    })

    setLoading(false)

    if (result.success) {
      router.push(`/login?message=${encodeURIComponent('Check your email to verify your account')}`)
    } else {
      setError(result.error || 'An error occured')
    }
  }

  return (
    <FormContainer heading={'Create an account'}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input label={'Email'} name={'email'} type={'email'} required />
        <Input label={'Username'} name={'username'} type={'text'} required />

        {/* Avatar selection */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Choose your avatar: {selectedAvatar?.name}
          </label>
          <div className="flex gap-3 flex-wrap">
            {avatars.map((avatar) => (
              <div
                key={avatar.avatarUrl}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => setSelectedAvatar(avatar)}
              >
                <img
                  src={`/gtalytics/avatars/${avatar.avatarUrl}`}
                  alt={avatar.name}
                  className={`w-16 h-16  border-2 ${
                    selectedAvatar?.avatarUrl === avatar.avatarUrl
                      ? 'border-emerald-600'
                      : 'border-transparent'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <Input label={'Password'} name={'password'} type={'password'} required />
        <Input
          label={'Confirm Password'}
          placeholder={'Re-enter your password'}
          name={'confirmPassword'}
          type={'password'}
          required
        />

        {error && <p className="text-red-500">{error}</p>}
        <SubmitButton loading={isLoading} text={'Create Account'} />

        <div className="mt-4">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-emerald-950 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </form>
    </FormContainer>
  )
}
