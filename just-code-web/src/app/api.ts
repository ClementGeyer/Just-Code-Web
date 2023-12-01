import axios from "axios";
import { apiUrl, localhostUrl } from "./const";

/**
 * @function
 * @name findOrCreateUser
 * @description Finds or creates a user using the provided sessionUser object.
 * 
 * @param {any} sessionUser - The sessionUser object used to find or create the user.
 * 
 * @return {Promise<any>} - The data returned from the API call.
 */
export async function findOrCreateUser(sessionUser: any){
    try {
        const {data} = await axios.post( apiUrl + "/findOrCreateUser", { user: sessionUser },);
        return data;
      } catch (err: any) {
        console.log(err)
      }
}

/**
 * @function
 * @name sendFeedback
 * @description Sends feedback to the server.
 * @param {String} name - The name of the person giving the feedback.
 * @param {String} feedback - The feedback message.
 * @return {Promise} - A promise that resolves to the response data from the server.
 */
export async function sendFeedback(name: String, feedback: String){
  try{
    const {data} = await axios.post( apiUrl + "/sendFeedback", { name: name, feedback: feedback },)
    return data;
  } catch(err: any){
    console.log(err)
  }
}

/**
 * @function
 * @name createCheckoutSession
 * @description Creates a checkout session for a user
 * 
 * @param {Boolean} yearly - Whether the user wants a yearly subscription or not
 * @param {String} user_email - The email of the user
 * 
 * @return {Promise} - A promise that resolves to the data of the created checkout session
 */
export async function createCheckoutSession(yearly: Boolean, user_email: String){
  try{
    const {data} = await axios.post( apiUrl + "/create-checkout-session", { yearly: yearly, user_email: user_email   })
    return data;
  } catch(err: any){
    console.log(err)
  }
}

/**
 * @function
 * @name cancelSubscription
 * @description Cancels a subscription for a given session user.
 * 
 * @param {any} sessionUser - The session user object.
 * 
 * @return {Promise<any>} - The data returned from the cancel subscription API call.
 */
export async function cancelSubscription(sessionUser: any){
  try{
    const {data} = await axios.post( apiUrl + "/cancel-subscription", { user: sessionUser })
    return data;
  } catch(err: any){
    console.log(err)
  }
}