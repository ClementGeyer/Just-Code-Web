import axios from "axios";

export async function createUser(email: String){
    try {
        const {data} = await axios.post("http://localhost:8080/createUser", { email: email });
        return data;
      } catch (err: any) {
        console.log(err)
      }
}