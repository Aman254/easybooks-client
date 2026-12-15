import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'
import { ReduxProvider } from '@/components/providers/redux-providers'
import { RegistrationProvider } from '@/components/providers/registration-provider'
import { Suspense } from 'react'


const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: 'Easy Books | New and used books across India',
  description:
    'Shop new releases and carefully graded used books, delivered across India. Pay with UPI, cards or cash on delivery. Free delivery on orders over ₹499.',
  generator: 'v0.app',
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
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${roboto.variable} bg-background`}>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
        <ReduxProvider>
          <RegistrationProvider>
            {children}
          </RegistrationProvider>

        </ReduxProvider>
        </Suspense>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
