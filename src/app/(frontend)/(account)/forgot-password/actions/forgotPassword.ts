'use server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Response } from '../../create-account/actions/create'
import { redirect } from 'next/navigation'

export async function ForgotPassword({ email }: { email: string }): Promise<Response> {
  const payload = await getPayload({ config })
  try {
    await payload.forgotPassword({
      collection: 'customers',
      data: { email },
    })
  } catch (error) {
    console.log('Forgot password error', error)
    return {
      success: false,
      error: 'An error occurred while attempting to reset the password. Please try again.',
    }
  }
  return { success: true }
}
