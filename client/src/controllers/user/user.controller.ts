import { handleApiError } from "../../lib/utils/errorHandling";
import { UserService } from "../../services/user/user.service";




export class UserController{
    static async findUser(){
        try {
         
             const response=await UserService.getUser()
            
             return response.activeUser
        } catch (error) {
            handleApiError(error)
            console.log(error)
        }
    }

    static async findAllExperts(page:number,limit:number){
        try {
            const response=await UserService.getExperts(page,limit)
            return response.data
        } catch (error) {
            console.log(error)
        }
    }
       static async findExpertById(id:string){
        try {
            const response=await UserService.getExpertById(id)
            return response.data
        } catch (error) {
            console.log(error)
        }
    }

       static async findExpertAvailableSlots(expertId:string){
        try {
            const response=await UserService.getExpertsSlots(expertId)
            console.log("slotot",response)
            return response.data
        } catch (error) {
            console.log(error)
        }
    }


  static async findExpertSlotsMonthBased(month:number,year:number,expertId:string){
      try {
         const response=await UserService.findSlotsMonthBased(month,year,expertId)
         console.log("again",response)
         return response
      } catch (error) {
        console.log(error)
      }
  }


}