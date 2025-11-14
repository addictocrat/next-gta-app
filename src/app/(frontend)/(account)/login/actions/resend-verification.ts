'use server'

import { getPayload } from 'payload'
import config from '@payload-config'
import crypto from 'crypto'

const resendVerification = async (email: string) => {
  const payload = await getPayload({ config })

  try {
    const users = await payload.find({
      collection: 'customers',
      where: {
        email: { equals: email },
      },
    })

    const user = users.docs[0]

    if (!user) {
      return { success: false, error: 'No user found with that email.' }
    }

    if (user._verified) {
      return { success: false, error: 'This account is already verified.' }
    }

    // Rate limit (2 min)
    const now = Date.now()
    const lastVerification = user.lastVerification ? new Date(user.lastVerification).getTime() : 0
    const diffMinutes = Math.floor((now - lastVerification) / 1000 / 60)
    if (diffMinutes < 2) {
      return {
        success: false,
        error: `You can request a new verification in ${2 - diffMinutes} minutes.`,
      }
    }

    // Generate new verification token manually
    const token = crypto.randomBytes(32).toString('hex')

    // Save token and lastVerification date
    await payload.update({
      collection: 'customers',
      id: user.id,
      data: {
        _verificationToken: token,
        lastVerification: new Date().toISOString(),
      },
    })

    // Send the email
    await payload.sendEmail({
      to: email,
      from: process.env.SMTP_USER,
      subject: 'Verify your email address',
      html: `
        <div>
          <h1>Hey ${user.username}, verify your gtalytics account</h1>
          <p>Verify your email address by clicking 
          <a href="${process.env.NEXT_PUBLIC_SERVER_URL}/verify?token=${token}">here</a>.</p>
        </div>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: 'Something went wrong while resending verification email.' }
  }
}

export default resendVerification
