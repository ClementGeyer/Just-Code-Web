import AuthProvider from './context/AuthProvider'
import NavBar from './components/NavBar'
import { Analytics } from '@vercel/analytics/react';
import GoogleAnalytics from "./components/GoogleAnalytics";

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
        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
            <GoogleAnalytics ga_id= 
            {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
          ) : null}
      </head>
      <body>
        <AuthProvider>
          <NavBar/>
          {children}
          <Analytics />
        </AuthProvider>
      </body>
    </html>
  )
}
