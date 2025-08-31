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
}