'use client'

import { SessionProvider } from 'next-auth/react'

/**
 * @module AuthProvider
 * @type {React.FC}
 * @description This component is a wrapper component that provides authentication functionality to its child components. It wraps the child components with the SessionProvider component, which manages the user session and authentication state. The AuthProvider component takes a single prop, children, which is a React node representing the child components that will be wrapped by the AuthProvider.
 * 
 * @requires module:SessionProvider
 * 
 * @example
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 */
export default function AuthProvider({ children }: {
    children: React.ReactNode
}) {
    return (
        <SessionProvider>
            {children}
        </SessionProvider>
    )
}