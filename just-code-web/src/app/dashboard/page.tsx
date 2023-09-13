import { options } from "../api/auth/[...nextauth]/options";
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth/next"
import { findOrCreateUser } from "../api";
import '../styles/Dashboard.css'
import '../styles/globals.css'

export default async function Dashboard() {

    const session = await getServerSession(options)

    if (session && session.user && session.user.email) {
      const dbUser = await findOrCreateUser(session.user)

      return (
        <div className="dashboard"> 
          <h1>Hello {dbUser.name} !</h1>
          <p>Your plan: {dbUser.premium ? "Premium" : "Free"}</p>
          <p className="stats">Statistics will come soon...</p>
          {/* Cancel subscribtion */}
        </div>
      )
    }
    return <p>Access Denied</p>
}