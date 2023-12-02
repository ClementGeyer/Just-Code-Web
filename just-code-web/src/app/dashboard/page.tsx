import { options } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth/next"
import { findOrCreateUser } from "../api";
import '../styles/Dashboard.css'
import '../styles/globals.css'
import CancelSubscriptionButton from "../components/CancelSubscriptionButton";
import { NextSeo } from "next-seo";

/**
 * @module Dashboard
 * @type {React.FC}
 * @description This component is responsible for rendering the user's dashboard. It displays the user's name, plan type (premium or free), and relevant information about their subscription status. If the user is on a free trial, it also shows the start date and the number of days left in the trial. If the user has a paid subscription, it provides an option to cancel the subscription.
 * @requires module:getServerSession
 * @requires module:findOrCreateUser
 * @requires module:CancelSubscriptionButton
 * @example 
 * <Dashboard />
 */
export default async function Dashboard() {

    const session = await getServerSession(options)

	/**
	 * Calculates the number of free trial days left based on the start date.
	 * @name freeTrialsDaysLeft
	 * @param {Date} startDate - The start date of the free trial.
	 * @return {number} - The number of free trial days left.
	 */
    function freeTrialsDaysLeft(startDate: Date) {
      const currentDate = new Date();
      const diffTime = currentDate.valueOf() - startDate.valueOf();
      const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24)); 
      return 16 - diffDays
    }

	/**
	 * Calculates the premium limit date based on the last payment and plan type.
	 * @name calculatePremiumLimitDate
	 * @description This function takes in the last payment date and the plan type and calculates the premium limit date based on these inputs.
	 * @param {any} lastPayment - The last payment date.
	 * @param {boolean} planType - The plan type. True for monthly, false for yearly.
	 * @return {string} - The premium limit date in the format "weekday, month day, year".
	 */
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
          <NextSeo
              title="JustCodeAI - Dashboard page"
              description="The dashboard page where the user can manage it's plan."
          />
          <h1>Hello {user.name} !</h1>
          <p>Your plan: {user.premium ? "Premium" : "Free"}</p>
          {
            (user.premium && user.subscriptionStatus !== null) && <p>{ user.subscriptionStatus === "paid" ? "Next payment: " : "Premium canceled, access available until :" } {user.subscriptionPlan === "monthly" ? calculatePremiumLimitDate(new Date(user.lastPaymentDate), true) : calculatePremiumLimitDate(new Date(user.lastPaymentDate), false)}</p>
          }
          {
            (daysLeft > 0 && user.subscriptionStatus === null ) && <div>
              <p>Free trial start date : {freeTrialStartDate.toLocaleDateString("en-EN", {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}</p>
              <p>{daysLeft} days left</p>
            </div>
          }
          {
            user.subscriptionStatus === "paid" && <CancelSubscriptionButton sessionUser={user}/>
          }
        </div>
      )
    }
    return <p>Access Denied</p>
}