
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
    static async findExpertById(id:string){
      try {
           const response=await axiosInstance.get(`/expert/${id}`)
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }
}