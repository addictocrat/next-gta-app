'use client'

import React from 'react'
import { LogOut, User as UserIcon } from 'lucide-react'

import { CMSLink } from '@/components/Link'
import type { Customer, Header as HeaderType } from '@/payload-types'
import { LogoutButton } from '@/app/(frontend)/(auth)/components/LogoutButton'
import { LoginButton } from '@/app/(frontend)/(auth)/components/LoginButton'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

type HeaderNavProps = { data: HeaderType; user: Customer | null }

export const HeaderNav: React.FC<HeaderNavProps> = ({ data, user }) => {
  console.log(user)
  const navItems = data?.navItems || []

  return (
    <nav className="flex gap-3 items-center">
      {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} className="text-white" appearance="inline" size="lg" />
      })}
      {/* <Link href="/search">
        <span className="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link> */}
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ms-2 flex items-center gap-2 focus:outline-none">
              <img
                src={`/gtalytics/avatars/${user.avatarUrl}`}
                alt="User Avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
              {/* {user.username || user.email}{' '} */}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuItem asChild className="p-0">
              <div className="flex w-full items-center px-2 py-1.5">
                <UserIcon className=" h-4 w-4" />
                <div className="flex flex-col gap-2">
                  <button className={`px-3 py-2  font-bold`}>Profile</button>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="p-0">
              <div className="flex w-full items-center px-2 py-1.5">
                <LogOut className="mr-2 h-4 w-4" />
                <LogoutButton />
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        // <Link href="/login" className="text-white">
        //   Login
        // </Link>
        <></>
      )}
    </nav>
  )
}
