import type { CollectionConfig } from 'payload'

export const Customers: CollectionConfig = {
  slug: 'customers',
  auth: {
    tokenExpiration: 12 * 60 * 60,
    verify: {
      generateEmailSubject(args) {
        return `Hey ${args.user.username}, verify your email address here`
      },
      generateEmailHTML(args) {
        return `<div><h1>Hey ${args.user.username}, verify your email address by clicking <a href='${process.env.NEXT_PUBLIC_SERVER_URL}/verify?token=${args.token}'>here</a></h1></div>`
      },
    },
    forgotPassword: {
      generateEmailSubject(args) {
        return `Hey ${args?.user.username}, reset your password here`
      },
      generateEmailHTML(args) {
        return `
  <div style="font-family: Arial, sans-serif; color: #333; text-align: center; padding: 40px;">
    <h1 style="color: #111;">Hi ${args?.user.username},</h1>
    <p style="font-size: 16px; line-height: 1.5;">
      We received a request to reset your password. Click the button below to create a new one.
      If you didn’t request a password reset, just ignore this email — your account is safe.
    </p>
    <a 
      href="${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${args?.token}" 
      style="display: inline-block; margin: 20px 0; padding: 12px 25px; background-color: #111; color: #fff; text-decoration: none; border-radius: 5px; font-weight: bold;"
    >
      Reset Password
    </a>
    <p style="font-size: 12px; color: #777;">If the button doesn't work, copy and paste the link below into your browser:</p>
    <p style="font-size: 12px; color: #777;">${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${args?.token}</p>
    <div style="margin-top: 40px;">
      <img src="https://pub-0b6a4679ccf84861ad706fa8b4237f22.r2.dev/gtalyticslogo.svg" alt="Logo" style="width: 120px; filter: brightness(0);"/>
    </div>
  </div>
  `
      },
    },

    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      domain: process.env.COOKIE_DOMAIN,
    },
    loginWithUsername: {
      allowEmailLogin: true, // default: false
      requireEmail: false, // default: false
    },
  },
  admin: {
    useAsTitle: 'username',
  },
  access: {
    create: () => true,
    admin: () => false,
  },
  fields: [
    {
      type: 'text',
      name: 'username',
    },
    {
      type: 'text',
      name: 'avatarUrl',
    },
    {
      name: 'tier',
      type: 'radio',
      interfaceName: 'tierProps',
      options: ['free', 'premium', 'affiliate'],
      defaultValue: 'free',
    },
    {
      name: 'lastVerification',
      type: 'date',
    },
    { name: '_verificationToken', type: 'text', hidden: true },
  ],
}
