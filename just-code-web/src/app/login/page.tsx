import React, { useState } from 'react';
import '../styles/Login.css'
import '../styles/globals.css'
import { getServerSession } from "next-auth/next"
import { authOptions } from "./api/auth/[...nextauth]"
import { useSession } from "next-auth/react"


export default async function Home() {

    const { data: session } = useSession()

    console.log(session)

    if (session) {
        return (
          <>
            <h1>Protected Page</h1>
            <p>You can view this page because you are signed in.</p>
          </>
        )
      }
      return <p>Access Denied</p>
}