import { axiosInstance } from "../configs/axios.configs.ts";
import { handleApiError } from "../lib/utils/errorHandling.ts";
import type { ISignUp } from "../types/types.ts";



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
    static async signUp(data:ISignUp){
        try {
             const response=await axiosInstance.post("/auth/signup",data)
             return response.data
        } catch (error) {
            if(error){
                handleApiError(error)
             }
        }
    }

    static async logOut(){
        try {
             const response=await axiosInstance.post("/auth/logout")
             return response.data
        } catch (error) {
               if(error){
                handleApiError(error)
             }
        }
    }
}