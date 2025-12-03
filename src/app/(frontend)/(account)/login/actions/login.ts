'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { cookies } from 'next/headers'
import type { Customer } from '@/payload-types'
import { Response } from '../../create-account/actions/create'
import resendVerification from './resend-verification'

interface LoginParams {
  email: string
  password: string
}

export type Result = {
  exp?: number
  token?: string
  user?: Customer
}

export async function login({ email, password }: LoginParams): Promise<Response> {
  const payload = await getPayload({ config })

  const users = await payload.find({
    collection: 'customers',
    where: {
      email: {
        equals: email,
      },
    },
  })

  const user = users.docs[0] as Customer

  if (user && !user._verified) {
    const resendResult = await resendVerification(email)
    if (resendResult.success) {
      return {
        success: false,
        error: 'Please verify your account. A new verification email has been sent.',
      }
    } else {
      return { success: false, error: resendResult.error }
    }
  }

  try {
    const result: Result = await payload.login({
      collection: 'customers',
      data: {
        email,
        password,
      },
    })

    if (result.token) {
      const cookieStore = await cookies()
      cookieStore.set('payload-token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
      })

      return { success: true }
    } else {
      return { success: false, error: 'No token received' }
    }
  } catch (e) {
    console.log(e)
    return {
      success: false,
      error: 'The email or password provided is incorrect. Please try again.',
    }
  }
}
