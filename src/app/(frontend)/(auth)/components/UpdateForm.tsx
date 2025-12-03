'use client'

import React, { useState, ReactElement } from 'react'
import { useRouter } from 'next/navigation'
import SubmitButton from '@/components/CustomerForm/SubmitButton'
import { Input } from '@/components/CustomerForm/Input'
import { FormContainer } from '@/components/CustomerForm/FormContainer'
import { update } from '../actions/update'
import { Response } from '../../(account)/create-account/actions/create'
import type { Customer } from '@/payload-types'

export default function UpdateForm({
  user,
  tiers,
}: {
  user: Customer
  tiers: Customer['tier'][]
}): ReactElement {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    setLoading(true)
    setError(null)
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email') as string
    const username = formData.get('username') as string

    const result: Response = await update({ email, username })

    setLoading(false)
    if (result.error) {
      setError(result.error || 'An error occurred')
    } else {
      router.push(`/dashboard`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-4`}>
      <Input label="Email" name="email" type="email" defaultValue={user.email || ''} />
      <Input label="Username" name="username" type="text" defaultValue={user.username || ''} />
      {/* <fieldset className="flex flex-wrap gap-4 justify-around items-center">
        <legend>Your tier:</legend>
        {tiers && tiers.length > 0 ? (
          tiers.map((tier, i) => (
            <div key={i} className={`text-emerald-950/30 `}>
              <input
                className="inert:opacity-60"
                inert
                id={tier!}
                readOnly
                type="radio"
                checked={user.tier === tier}
                name="tier"
              />
              <label className="ms-2" htmlFor={tier!}>
                {tier?.toLocaleUpperCase()}
              </label>
            </div>
          ))
        ) : (
          <p>No tiers available.</p>
        )}
      </fieldset> */}
      {error && <div className="text-red-500">{error}</div>}
      <SubmitButton loading={loading} text="Save Changes" />
    </form>
  )
}
