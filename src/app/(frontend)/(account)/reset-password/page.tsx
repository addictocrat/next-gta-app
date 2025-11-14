import React from 'react'
import { getUser } from '../../(auth)/actions/getUser'
import { redirect } from 'next/navigation'
import ResetPasswordForm from './components/ResetPasswordForm'

interface SearchParams {
  [key: string]: string | undefined
}

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<React.ReactElement> {
  const user = await getUser()
  if (user) {
    redirect('/')
  }
  const { token, message } = await searchParams

  if (token) {
    return (
      <div className={`h-[100vh] w-full mx-auto sm:max-w-sm `}>
        <div className={`flex justify-center items-center`}>
          {message && (
            <p className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {message}
            </p>
          )}
        </div>
        <ResetPasswordForm token={token} />
      </div>
    )
  } else {
    redirect(`/login?message=${encodeURIComponent('No reset token found!')}`)
  }
}
