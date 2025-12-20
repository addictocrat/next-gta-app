import type { Metadata } from 'next'

import { Montserrat, Red_Hat_Display } from 'next/font/google'
import localFont from 'next/font/local'

const redHatDisplay = Red_Hat_Display({
  subsets: ['latin'],
  variable: '--font-red-hat-display',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

const neueMontreal = localFont({
  src: [
    {
      path: './next/font/local/NeueMontreal-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './next/font/local/NeueMontreal-Italic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: './next/font/local/NeueMontreal-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './next/font/local/NeueMontreal-BoldItalic.otf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-neue-montreal',
})

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

import { getUser } from './(auth)/actions/getUser'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  const user = await getUser()

  return (
    <html
      className={cn(
        neueMontreal.variable,
        redHatDisplay.variable,
        GeistMono.variable,
        montserrat.variable,
      )}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header user={user} />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@payloadcms',
  },
}
