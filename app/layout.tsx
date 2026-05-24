import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeLit — Learn Typing Through Classic Literature',
  description: 'Gamified typing practice using public domain novels with WPM tracking, accuracy scores, and progress visualization.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="84c81be3-9aa8-4a06-971d-9c93d8517e4a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
