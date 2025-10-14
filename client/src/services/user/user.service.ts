import { axiosInstance } from "../../configs/axios.configs.ts"
import { handleApiError } from "../../lib/utils/errorHandling"




export class UserService{
    static async getUser(){
      try {
      
          const response=await axiosInstance.get("/user")
         
        return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
      
    }
      static async getExperts(page:number,limit:number){
      try {
      
          const response=await axiosInstance.get(`/user/findexperts?page=${page}&limit=${limit}`,)
     
        return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }
         static async getExpertById(id:string){
      try {
      
          const response=await axiosInstance.get(`/user/findexpert/${id}`)
          console.log("EXE",response)
     
        return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }

       static async getExpertsSlots(expertId:string){
      try {
      
          const response=await axiosInstance.get(`/user/monthlyslots/${expertId}`)
          console.log("experetsslots",response)
        return response.data
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }

         static async findSlotsMonthBased(month:number,year:number,expertId:string){
       
      try {
           const response=await axiosInstance.get(`/user/monthlyslots/${expertId}?month=${month}&year=${year}`)
           console.log("dios",response)
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }
}