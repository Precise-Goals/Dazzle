import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/ui/Navbar'
import LenisProvider from '@/components/providers/LenisProvider'
import { AuthProvider } from '@/context/AuthContext'
import AuthModal from '@/components/auth/AuthModal'
import OnboardingModal from '@/components/auth/OnboardingModal'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Dazzle | EV Command Center',
  description: 'AI Command Center for Industrial EV Supply Chain & Asset Intelligence',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-light text-dark antialiased`}>
        <AuthProvider>
          <LenisProvider>
            <Navbar />
            <main className="min-h-screen bg-light">
              {children}
            </main>
          </LenisProvider>
          <AuthModal />
          <OnboardingModal />
        </AuthProvider>
      </body>
    </html>
  )
}
