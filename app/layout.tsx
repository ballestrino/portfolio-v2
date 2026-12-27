import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Ignacio Ballestrino, programador en Montevideo',
  description:
    'Soy Nacho Ballestrino, programador de Montevideo. Hago webs, tiendas online y sistemas a medida para pymes de Uruguay desde InnovaWave.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-UY" className={geist.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
