import axios from "axios";

export async function createUser(email: String){
    try {
        const {data} = await axios.post("https://just-code-api.onrender.com/generateSingleLineComment", { code: email },);
        return data;
      } catch (err: any) {
        console.log(err)
      }
}