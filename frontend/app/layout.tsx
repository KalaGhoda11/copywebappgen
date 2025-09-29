import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Scriptkiddos_Appforger - AI-Powered CRUD App Generator',
  description: 'Generate all types of CRUD Android apps from prompts using AI and templates. Build, customize, and download APK files instantly. Perfect for developers and hackathon builders.',
  keywords: ['mobile app', 'CRUD app generator', 'AI', 'React Native', 'Expo', 'APK builder', 'hackathon', 'developers'],
  authors: [{ name: 'Scriptkiddos_Appforger Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.className}>
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
          {children}
        </div>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#000',
              color: '#22c55e',
              border: '1px solid #22c55e',
              fontFamily: 'JetBrains Mono, monospace',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#000',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#000',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
