'use client'
import React, { useState } from 'react';
import '../styles/globals.css'
import '../styles/NavBar.css'
import Link from 'next/link';
import { useSession } from 'next-auth/react'

export default function NavBar() {

    const { data: session, status } = useSession()

    return(
        <div className="navbar">
            <div className="navbarElements">
                <Link href="/"><p>Home</p></Link>
                <Link href="/pricing"><p>Pricing</p></Link>
                { !session && <Link href="/api/auth/signin"><p>Login</p></Link>}
                { session && <Link href="/dashboard"><p>Dashboard</p></Link>}
                { session && <Link href="/api/auth/signout"><p>Logout</p></Link>}
            </div>
        </div>
    )
}