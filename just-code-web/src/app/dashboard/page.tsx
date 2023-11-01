import { options } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth/next"
import { findOrCreateUser } from "../api";
import '../styles/Dashboard.css'
import '../styles/globals.css'
import ActivateFreeTrialButton from "../components/ActivateFreeTrialButton";
import CancelSubscriptionButton from "../components/CancelSubscriptionButton";

export default async function Dashboard() {

    const session = await getServerSession(options)

    function freeTrialsDaysLeft(startDate: Date) {
      const currentDate = new Date();
      const diffTime = currentDate.valueOf() - startDate.valueOf();
      const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24)); 
      return 16 - diffDays
    }

    function calculatePremiumLimitDate(lastPayment: any, planType: boolean){
      let endDate = new Date(lastPayment);
      // Monthly
      if(planType){
        endDate.setMonth(lastPayment.getMonth() + 1)
      } 
      //Yearly
      else {
        endDate.setFullYear(lastPayment.getFullYear() + 1)
      }
      return endDate.toLocaleDateString("en-EN", {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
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
            user.premium && <p>{ user.subscriptionStatus === "paid" ? "Next payment: " : "Premium canceled, access available until :" } {user.subscriptionPlan === "monthly" ? calculatePremiumLimitDate(new Date(user.lastPaymentDate), true) : calculatePremiumLimitDate(new Date(user.lastPaymentDate), false)}</p>
          }
          {
            (user.freeTrial === null && !user.premium) && <ActivateFreeTrialButton sessionUser={user}/>
          }
          {
            (daysLeft > 0 && !user.premium) && <div>
              <p>Free trial start date : {freeTrialStartDate.toLocaleDateString("en-EN", {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}</p>
              <p>{daysLeft} days left</p>
            </div>
          }
          <p className="stats">Statistics will come soon...</p>
          {
            user.subscriptionStatus === "paid" && <CancelSubscriptionButton sessionUser={user}/>
          }
        </div>
      )
    }
    return <p>Access Denied</p>
}