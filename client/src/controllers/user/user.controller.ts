import { handleApiError } from "../../lib/utils/errorHandling";
import { UserService } from "../../services/user/user.service";




export class UserController{
    static async findUser(){
        try {
            console.log("iiii")
             const response=await UserService.getUser()
               console.log("i",response)
             return response.activeUser
        } catch (error) {
            handleApiError(error)
            console.log(error)
        }
    }
}