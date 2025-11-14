'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { getUser } from './getUser'
import type { Customer } from '@/payload-types'
import { Response } from '../../(account)/create-account/actions/create'
import { redirect } from 'next/navigation'

interface UpdateParams {
  email?: string
  username?: string
  password?: string
}

export async function update({ email, username, password }: UpdateParams): Promise<Response> {
  const payload = await getPayload({ config })
  const user: Customer | null = await getUser()

  if (!user) {
    redirect(`/login?message=${encodeURIComponent('Please log in to update your account.')}`)
  } else {
    try {
      await payload.update({
        collection: 'customers',
        id: user.id, // 'user' is guaranteed to be non-null here
        data: {
          email,
          username,
          password,
        },
      })
    } catch (error) {
      console.error('Update error:', error) // Log the full error object for better debugging
      return {
        success: false,
        error: 'Failed updating your account.',
      }
    }
    return {
      success: true,
    }
  }
}
