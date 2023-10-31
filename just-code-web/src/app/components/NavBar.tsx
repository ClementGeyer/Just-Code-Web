'use client'
import React, { useState } from 'react';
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

    return(
        <div className="navbar">
            <a href='/'><Image src={logo} className="navbarLogo" alt="Logo"/></a>
            <div className="navbarElements">
                <Link href="/"><p className='pLinksHover'>Home</p></Link>
                <Link href="/pricing"><p className='pLinksHover'>Pricing</p></Link>
                { status === "authenticated" ? (
                    <>
                        <Link href="/dashboard"><p className='pLinksHover'>Dashboard</p></Link>
                        <a className="logout" onClick={() => signOut().then((res: any) => res.redirect('/'))}><FontAwesomeIcon icon={faRightFromBracket} style={{color: "#ffffff"}} /></a>
                    </>
                ) : status === "loading" ? (
                    <>
                        <p>Loading...</p>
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