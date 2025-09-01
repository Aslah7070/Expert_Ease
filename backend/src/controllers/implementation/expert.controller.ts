import { inject, injectable } from "tsyringe";
import { ExpertService } from "../../services/implementation/expert.service";
import { RequestHandler } from "express";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";


@injectable()
export class ExpertController{
    constructor(
        @inject("ExpertService") private expertService:ExpertService){}

                registerExpert:RequestHandler=async(req,res,next)=>{
            const datas= req.body
                  const files = req.files as {
        [fieldname: string]: Express.Multer.File[];
      };
            const regsteredExpert=await this.expertService.signUpExpert(datas,files)
                if(regsteredExpert){
                        res.status(HttpStatus.OK).json({success:true,message:"find the user",regsteredExpert})
                        return
                       }else{
                        return res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.USER_NOT_FOUND})
                        
                       }  
        }


}