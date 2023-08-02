import axios from "axios";

export async function createUser(email: String){
    try {
        const {data} = await axios.post("https://just-code-api.onrender.com/createUser",
         { email: email },
         { headers: {
          'Access-Control-Allow-Origin' : '*',
          'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS', 
          }
        });
        return data;
      } catch (err: any) {
        console.log(err)
      }
}