import { redirect } from 'next/navigation'
import React, { ReactNode } from 'react'
import { getUser } from './actions/getUser'

const Template: React.FC<{ children: ReactNode }> = async ({ children }) => {
  const user = await getUser()
  if (!user) {
    redirect('/login')
  }
  console.log('template.tsx called')
  return <>{children}</>
}

export default Template
