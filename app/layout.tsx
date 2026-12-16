import { Suspense, type ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { Roboto } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'

import { ReduxProvider } from '@/components/providers/redux-providers'
import { AuthProvider } from '@/components/providers/auth-provider'
import { RegistrationProvider } from '@/components/providers/registration-provider'

import './globals.css'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: {
    default: 'EasyBooks | Discover, Read and Explore',
    template: '%s | EasyBooks',
  },
  description:
    'Discover your next favourite book, explore new genres and build your personal library with EasyBooks.',
  applicationName: 'EasyBooks',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        sizes: '32x32',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2f6bff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
          <ReduxProvider>
            <AuthProvider>
              <RegistrationProvider>
                {children}
              </RegistrationProvider>
            </AuthProvider>
          </ReduxProvider>
        </Suspense>

        {process.env.NODE_ENV === 'production' && (
          <Analytics />
        )}
      </body>
    </html>
  )
}