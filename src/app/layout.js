import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/ui/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Dazzle | EV Command Center',
  description: 'AI Command Center for Industrial EV Supply Chain & Asset Intelligence',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-light text-dark antialiased`}>
        <Navbar />
        <main className="min-h-screen bg-light">
          {children}
        </main>
      </body>
    </html>
  )
}
