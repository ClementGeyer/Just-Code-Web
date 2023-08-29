import AuthProvider from './context/AuthProvider'
import NavBar from './components/NavBar'

export const metadata = {
  title: 'JustCode',
  description: 'AI generated comments',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <NavBar/>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
