import { options } from "../api/auth/[...nextauth]/options";
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth/next"
import '../styles/Dashboard.css'
import '../styles/globals.css'

export default async function Dashboard() {

    const session = await getServerSession(options)

    if (session) {
        return (
          <div className="dashboard">
            <h1>Hello {session.user?.name}</h1>
            <p>Statistics will come soon...</p>
            {/* Cancel subscribtion */}
          </div>
        )
      }
      return <p>Access Denied</p>
}