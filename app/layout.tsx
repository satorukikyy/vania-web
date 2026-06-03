import type { Metadata } from 'next'
import { Nunito, Pacifico } from 'next/font/google'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  weight: ['400', '600', '700', '800', '900'],
})

const pacifico = Pacifico({
  subsets: ['latin'],
  variable: '--font-pacifico',
  weight: '400',
})

export const metadata: Metadata = {
  title: 'Untuk Vanya — Dari Rizky dengan Cinta 💕',
  description: 'Karena 314km itu gak ada artinya kalau hatinya udah di sini.',
  openGraph: {
    title: 'Untuk Vanya 💕',
    description: 'Dari Depok ke Brebes, 314km penuh kangen.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${nunito.variable} ${pacifico.variable}`}>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💕</text></svg>" />
      </head>
      <body className="font-nunito">{children}</body>
    </html>
  )
}
