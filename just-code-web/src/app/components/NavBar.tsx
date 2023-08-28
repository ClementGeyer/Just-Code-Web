'use client';
import React, { useState } from 'react';
import '../styles/globals.css'
import '../styles/NavBar.css'
import Link from 'next/link';

export default function NavBar() {

    return(
        <div className="navbar">
            <div className="navbarElements">
                <Link href="/"><p>Home</p></Link>
                <Link href="/pricing"><p>Pricing</p></Link>
                <Link href="/login"><p>Login</p></Link>
                <Link href="/signup"><p>Signup</p></Link>
            </div>
        </div>
    )
}