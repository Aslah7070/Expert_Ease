import { axiosInstance } from "../configs/axios.configs.ts";
import { handleApiError } from "../lib/utils/errorHandling.ts";



export class AuthService{
    static async login(email:string,password:string,userType:string){
        try {
            const response=await axiosInstance.post("/auth/login",{email,password,userType})
            return response.data


        } catch (error) {
             if(error){
                handleApiError(error)
             }
        }
    }
}