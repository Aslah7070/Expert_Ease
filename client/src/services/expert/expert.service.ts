
import { axiosInstance } from "../../configs/axios.configs.ts"
import { handleApiError } from "../../lib/utils/errorHandling"




export class ExpertService{
    static async registerAccount(datas:FormData){
      try {

       console.log("object",datas)
       const response=await axiosInstance.post("/expert/create",datas,{
           headers: { "Content-Type": "multipart/form-data" },
       })
       return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }
}