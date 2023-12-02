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

/**
 * @module NavBar
 * @type {React.FC}
 * @description This component renders a navigation bar with different links based on the current pathname and user session status. It includes a logo, home link, pricing link, and either a dashboard link and logout button if the user is authenticated, a loading spinner if the user session is loading, or a login with GitHub button if the user is not authenticated.
 * @requires module:react
 * @requires module:next/link
 * @requires module:next/image
 * @requires module:next-auth/client
 * @requires module:@fortawesome/react-fontawesome
 * @requires module:@fortawesome/free-solid-svg-icons
 * @example
 * <NavBar />
 */
export default function NavBar() {

    const { status } = useSession();

    const pathname = usePathname();

    return(
        <div className="navbar">
            <a href='/'><Image src={logo} className="navbarLogo" alt="Logo" title="Logo"/></a>
            <div className="navbarElements">
                <Link href="/"><p className={pathname === '/' ? 'colored' : 'pLinksHover'}>Home</p></Link>
                <Link href="/pricing"><p className={pathname === '/pricing' ? 'colored' : 'pLinksHover'}>Pricing</p></Link>
                { status === "authenticated" ? (
                    <>
                        <Link href="/dashboard"><p className={pathname === '/dashboard' ? 'colored' : 'pLinksHover'}>Dashboard</p></Link>
                        <button className="logout" onClick={() => signOut()}><FontAwesomeIcon icon={faRightFromBracket} className="fawhite" /></button>
                    </>
                ) : status === "loading" ? (
                    <>
                        <div className="lds-ring"><div></div><div></div><div></div><div></div></div>
                    </>
                )
                : (
                    <button className="loginGithub" onClick={() => signIn("github")}>
                        <Image className="gitHubLogo" src={gitHubLogo} alt="gitHubLogo"/>
                        <p>|  Login with GitHub</p>
                    </button>
                )}
            </div>
        </div>
    )
}