import { options } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth/next"
import { findOrCreateUser } from "../api";
import '../styles/Dashboard.css'
import '../styles/globals.css'
import ActivateFreeTrialButton from "../components/ActivateFreeTrialButton";

export default async function Dashboard() {

    const session = await getServerSession(options)

    function freeTrialsDaysLeft(startDate: Date) {
      const currentDate = new Date();
      const diffTime = currentDate.valueOf() - startDate.valueOf();
      const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24)); 
      return 16 - diffDays
    }

    if (session && session.user && session.user.email) {
      const user = await findOrCreateUser(session.user)
      
      console.log(user)

      const freeTrialStartDate = new Date(user.freeTrial)

      const daysLeft = freeTrialsDaysLeft(freeTrialStartDate);

      return (
        <div className="dashboard"> 
          <h1>Hello {user.name} !</h1>
          <p>Your plan: {user.premium ? "Premium" : "Free"}</p>
          {
            user.freeTrial === null && <ActivateFreeTrialButton sessionUser={user}/>
          }
          {
            daysLeft > 0 ? <div>
              <p>Free trial start date : {freeTrialStartDate.toLocaleDateString()}</p>
              <p>{daysLeft} days left</p>
            </div>
            : <p>Free trial is over</p>
          }
          <p className="stats">Statistics will come soon...</p>
          {/* Cancel subscribtion */}
        </div>
      )
    }
    return <p>Access Denied</p>
}