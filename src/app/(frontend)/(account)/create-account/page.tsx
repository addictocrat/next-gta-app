import React from 'react'
import CreateForm from './components/createForm'
import { getUser } from '../../(auth)/actions/getUser'
import { redirect } from 'next/navigation'

export default async function Page(): Promise<React.ReactElement> {
  const user = await getUser()
  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="mt-4 h-100vh mx-4 md:mx-0">
      <CreateForm />
    </div>
  )
}
