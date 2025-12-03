import React from 'react'
import LoginForm from './components/loginForm'
import { getUser } from '../../(auth)/actions/getUser'
import { redirect } from 'next/navigation'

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
    redirect('/dashboard')
  }

  const { message } = await searchParams

  return (
    <div className="mt-4 h-100vh mx-4 md:mx-0">
      {message && (
        <div className="flex justify-center my-8 w-full mx-auto sm:max-w-sm lg:max-w-md">
          <p
            className={`w-full p-4 bg-emerald-100 text-emeral-950 border border-emerald-950 rounded-md`}
          >
            {message}
          </p>
        </div>
      )}
      <LoginForm />
    </div>
  )
}
