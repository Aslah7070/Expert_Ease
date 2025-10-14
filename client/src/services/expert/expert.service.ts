
import type { Slot } from "../../components/re_usables/TimeSlotPicker.tsx"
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

      static async findActiveExpert(){
      try {
           const response=await axiosInstance.get(`/expert/me`)
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }

       static async createSlots(data: { date: string; time: Slot[] }[]){
        console.log("io",data)
      try {
           const response=await axiosInstance.post(`/expert/slots`,{data})
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }

        static async findSlots(page:number,limit:number){
       
      try {
           const response=await axiosInstance.get(`/expert/slots?page=${page}&limit=${limit}`)
           console.log("dios",response)
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }

        static async findSlotsMonthBased(month:number,year:number){
       
      try {
           const response=await axiosInstance.get(`/expert/monthlyslots?month=${month}&year=${year}`)
           console.log("dios",response)
           return response.data
      } catch (error) {
        handleApiError(error)
      }
    }

}