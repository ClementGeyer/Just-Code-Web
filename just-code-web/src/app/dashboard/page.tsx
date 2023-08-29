import { options } from "../api/auth/[...nextauth]/options";
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth/next"
import '../styles/Login.css'
import '../styles/globals.css'

export default async function Dashboard() {

    const session = await getServerSession(options)

    console.log('ses', session)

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