import axios from "axios";

export async function createUser(email: String){
    try {
      console.log(process.env.BASE_URL)
        const {data} = await axios.post(process.env.BASE_URL + "/createUser", { email: email });
        return data;
      } catch (err: any) {
        console.log(err)
      }
}