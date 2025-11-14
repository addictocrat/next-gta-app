import React from 'react'
import ForgotPasswordForm from './components/ForgotPasswordForm'

export default function Page() {
  return (
    <div className={`h-[100vh] w-full mx-auto sm:max-w-sm`}>
      <div className={`flex justify-center mt-8`}>
        <ForgotPasswordForm />
      </div>
    </div>
  )
}
