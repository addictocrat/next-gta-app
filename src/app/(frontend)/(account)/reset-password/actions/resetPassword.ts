'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import { Response } from '../../create-account/actions/create'

export interface ResetPasswordParams {
  token: string
  password: string
}

export async function resetPassword({ token, password }: ResetPasswordParams): Promise<Response> {
  const payload = await getPayload({ config })
  try {
    await payload.resetPassword({
      collection: 'customers',
      data: { token, password },
      overrideAccess: true,
    })
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
  return {
    success: true,
    error: 'Password reset successfully',
  }
}
