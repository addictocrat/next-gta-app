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
        return `<div><h1>Hey ${args?.user.username}, reset your password by clicking <a href='${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${args?.token}'>here</a> if this wasn't you, ignore this e-mail</h1></div>`
      },
    },

    cookies: {
      secure: true,
      sameSite: 'None',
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
