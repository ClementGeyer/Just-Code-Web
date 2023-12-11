import AuthProvider from './context/AuthProvider'
import NavBar from './components/NavBar'
import { Analytics } from '@vercel/analytics/react';
import GoogleAnalytics from "./components/GoogleAnalytics";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata = {
  title: 'JustCodeAI',
  description: 'JustCode is an AI-powered VSCode code commenting tool for JavaScript projects. It can generate JSDoc compatible comments.',
}

/**
 * @module RootLayout
 * @type {React.FC}
 * @description This component is the root layout for the application. It wraps the entire application in an HTML document and includes necessary dependencies and components such as FontAwesome icons, Google Analytics, authentication provider, navigation bar, and analytics.
 * @requires module:GoogleAnalytics
 * @requires module:AuthProvider
 * @requires module:NavBar
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The child components to render.
 * @returns {JSX.Element} The root layout JSX element.
 * @example
 * <RootLayout>
 *   <App />
 * </RootLayout>
 */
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
          <SpeedInsights />
          <Analytics />
        </AuthProvider>
      </body>
    </html>
  )
}
