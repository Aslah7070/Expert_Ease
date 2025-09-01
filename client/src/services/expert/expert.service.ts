
import { handleApiError } from "../../lib/utils/errorHandling"
import type { IExpertSignUp } from "../../types/types.ts"




export class ExpertService{
    static async registerAccount(datas:IExpertSignUp){
      try {

       console.log("object",datas)
      } catch (error) {
        console.log(error)
         handleApiError(error)
      }
    }
}