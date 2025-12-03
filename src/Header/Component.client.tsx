'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Customer, Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
  user: Customer | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, user }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className=" relative z-20   " {...(theme ? { 'data-theme': theme } : {})}>
      {/* <div className="h-[32px] w-full bg-[#000000]"></div> */}
      <div className="pt-2 mb-12 px-8 flex justify-between items-center h-[64px] w-full ">
        <Link href="/">
          <Logo loading="eager" priority="high" className="invert dark:invert-0 h-[26px] mt-1" />
        </Link>
        <HeaderNav data={data} user={user} />
      </div>
    </header>
  )
}
