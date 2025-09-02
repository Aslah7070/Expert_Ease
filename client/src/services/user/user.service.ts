import { axiosInstance } from "../../configs/axios.configs.ts"
import { handleApiError } from "../../lib/utils/errorHandling"




export class UserService{
    static async getUser(){
      try {
         console.log("response")
          const response=await axiosInstance.get("/user")
          console.log("use",response)
        return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }
}