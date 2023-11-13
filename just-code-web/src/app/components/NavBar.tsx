'use client'
import React, { useState } from 'react';
import { usePathname } from 'next/navigation'
import '../styles/globals.css'
import '../styles/NavBar.css'
import Link from 'next/link';
import { signIn, signOut, useSession } from "next-auth/react";
import logo from '../images/logo.png'
import Image from 'next/image';
import gitHubLogo from '../images/github-mark-white.png'
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function NavBar() {

    const { status } = useSession()

    const pathname = usePathname();

    return(
        <div className="navbar">
            <a href='/'><Image src={logo} className="navbarLogo" alt="Logo"/></a>
            <div className="navbarElements">
                <Link href="/"><p className={pathname === '/' ? 'colored' : 'pLinksHover'}>Home</p></Link>
                <Link href="/pricing"><p className={pathname === '/pricing' ? 'colored' : 'pLinksHover'}>Pricing</p></Link>
                { status === "authenticated" ? (
                    <>
                        <Link href="/dashboard"><p className={pathname === '/dashboard' ? 'colored' : 'pLinksHover'}>Dashboard</p></Link>
                        <a className="logout" onClick={() => signOut()}><FontAwesomeIcon icon={faRightFromBracket} style={{color: "#ffffff"}} /></a>
                    </>
                ) : status === "loading" ? (
                    <>
                        <div className="lds-ring"><div></div><div></div><div></div><div></div></div>
                    </>
                )
                : (
                    <a className="loginGithub" onClick={() => signIn("github")}>
                        <Image className="gitHubLogo" src={gitHubLogo} alt="gitHubLogo"/>
                        <p>|  Login with GitHub</p>
                    </a>
                )}
            </div>
        </div>
    )
}