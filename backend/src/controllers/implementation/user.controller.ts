import { inject, injectable } from "tsyringe";
import { UserService } from "../../services/implementation/user.service";
import { RequestHandler } from "express";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";


@injectable()
export class UserController{
    constructor(@inject("UserService") private userService:UserService){}

    findActiveUser:RequestHandler= async(req,res,next)=>{

        try {

            const {id}= JSON.parse(req.headers["x-user-payload"] as string)

           const activeUser=await this.userService.me(id)
           console.log("ac",activeUser)
           if(activeUser){
            res.status(HttpStatus.OK).json({success:true,message:"find the user",activeUser})
            return
           }else{
            return res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.USER_NOT_FOUND})
            
           } 

            res.send(id)
        } catch (error) {
            
        }

    }

}