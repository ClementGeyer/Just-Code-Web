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
      <head>
        <link rel="stylesheet" href="/node_modules/@fortawesome/fontawesome-free/css/all.css"/>
      </head>
      <body>
        <AuthProvider>
          <NavBar/>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
