import axios from "axios";
import { apiUrl, localhostUrl } from "./const";

export async function createUser(email: String){
    try {
        const {data} = await axios.post( apiUrl + "/createUser", { email: email },);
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