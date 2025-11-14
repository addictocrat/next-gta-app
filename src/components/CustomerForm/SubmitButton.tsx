import React from 'react'
import { Spinner } from '../ui/spinner'

export default function SubmitButton({
  loading,
  text,
}: {
  loading: boolean
  text: string
}): React.ReactElement {
  return (
    <button
      type={'submit'}
      className={`${loading ? 'cursor-not-allowed' : 'cursor-pointer'} bg-emerald-950 text-emerald-50 p-2 w-full rounded-md flex items-center gap-4 justify-center`}
      disabled={loading}
    >
      {loading ? (
        <Spinner className={`animate-spin ${loading ? 'inline-block' : 'hidden'}`} />
      ) : (
        text
      )}
    </button>
  )
}
