import './globals.css'

export const metadata = {
  title: 'Gagner Malin',
  description: 'Trouve plus vite les opportunités qui valent vraiment le coup.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
