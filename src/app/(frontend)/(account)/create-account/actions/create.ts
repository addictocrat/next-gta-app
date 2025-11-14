'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

interface CreateParams {
  email: string
  password?: string
  username: string
  avatarUrl: string
}

export interface Response {
  success: boolean
  error?: string
}

export async function create({
  email,
  password,
  username,
  avatarUrl,
}: CreateParams): Promise<Response> {
  const payload = await getPayload({ config })

  try {
    const find = await payload.find({
      collection: 'customers',
      where: {
        email: {
          equals: email,
        },
      },
    })
    if (find.totalDocs === 0) {
      try {
        await payload.create({
          collection: 'customers',
          data: {
            email,
            password,
            username,
            avatarUrl,
          },
        })
        return {
          success: true,
        }
      } catch (e) {
        console.log(e)
        return {
          success: false,
          error: 'Account creation went wrong.',
        }
      }
    } else {
      return { success: false, error: 'An account with the same email already exists.' }
    }
  } catch (e) {
    console.log('Sign up error: ', e)
    return {
      success: false,
      error: 'Sign up error.',
    }
  }
}
