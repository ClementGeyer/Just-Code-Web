import axios from "axios";
import { apiUrl, localhostUrl } from "./const";
import { User } from "next-auth";

export async function findOrCreateUser(sessionUser: any){
    try {
        const {data} = await axios.post( apiUrl + "/findOrCreateUser", { user: sessionUser },);
        return data;
      } catch (err: any) {
        console.log(err)
      }
}

export async function sendFeedback(name: String, feedback: String){
  try{
    const {data} = await axios.post( apiUrl + "/sendFeedback", { name: name, feedback: feedback },)
    return data;
  } catch(err: any){
    console.log(err)
  }
}

export async function createCheckoutSession(yearly: Boolean, user_email: String){
  try{
    const {data} = await axios.post( apiUrl + "/create-checkout-session", { yearly: yearly, user_email: user_email   })
    return data;
  } catch(err: any){
    console.log(err)
  }
}

export async function cancelSubscription(sessionUser: any){
  try{
    const {data} = await axios.post( apiUrl + "/cancel-subscription", { user: sessionUser })
    return data;
  } catch(err: any){
    console.log(err)
  }
}

export async function resumeSubscription(sessionUser: any){
  try{
    const {data} = await axios.post( apiUrl + "/resume-subscription", { user: sessionUser })
    return data;
  } catch(err: any){
    console.log(err)
  }
}

export async function activateFreeTrial(sessionUser: any){
  try{
    const {data} = await axios.post( apiUrl + "/activateFreeTrial", { user: sessionUser } )
    return data;
  } catch(err: any){
    console.log(err)
  }
}