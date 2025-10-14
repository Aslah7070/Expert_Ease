
import type { Slot } from "../../components/re_usables/TimeSlotPicker";
import { handleApiError } from "../../lib/utils/errorHandling";
import { ExpertService } from "../../services/expert/expert.service";
import type { IExpertSignUp } from "../../types/types";

export class ExpertController {
  static async expertAccount(
    values: IExpertSignUp,
    profileFile?: File | null,
    bannerFile?: File | null,
   
  ) {
    const formData = new FormData();
Object.keys(values).forEach((key) => {
  const typedKey = key as keyof IExpertSignUp;
  const value = values[typedKey];

  if (Array.isArray(value)) {
    formData.append(typedKey, JSON.stringify(value));
  } else {
    formData.append(typedKey, String(value));
  }
});

    if(profileFile){
        formData.append("profileImage",profileFile)
    }
    if(bannerFile){
        formData.append("bannerImage",bannerFile)
    }

    try {
    const response=await ExpertService.registerAccount(formData);
      if(response){
        console.log(response)
        return response
      }

    } catch (error) {
      handleApiError(error);
      console.log(error);
    }
  }

  static async findExpert(id:string){
      try {
         const response=await ExpertService.findExpertById(id)

         return response.expert
      } catch (error) {
        console.log(error)
      }
  }
    static async findExpertActive(){
      try {
         const response=await ExpertService.findActiveExpert()
         console.log(response)
         return response.activeUser
      } catch (error) {
        console.log(error)
      }
  }

    static async createExpertSlots(datesAndTimes: { date: string; time: Slot[]; }[]){
      try {
         const response=await ExpertService.createSlots(datesAndTimes)
         console.log(response)
         return response.activeUser
      } catch (error) {
        console.log(error)
      }
  }

     static async findExpertSlots(page:number,limit:number){
      try {
         const response=await ExpertService.findSlots(page,limit)
         console.log("cioo",response)
         return response
      } catch (error) {
        console.log(error)
      }
  }

       static async findExpertSlotsMonthBased(month:number,year:number){
      try {
         const response=await ExpertService.findSlotsMonthBased(month,year)
         console.log("again",response)
         return response
      } catch (error) {
        console.log(error)
      }
  }
}
