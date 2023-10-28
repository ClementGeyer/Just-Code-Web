import AuthProvider from './context/AuthProvider'
import NavBar from './components/NavBar'
import { Analytics } from '@vercel/analytics/react';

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
        { /* Google tag (gtag.js) */ }
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-HNCV1DMDWK"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
            page_path: window.location.pathname,
          });
          `,
          }}
        />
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
