import { RequestHandler } from "express";
import { inject, injectable } from "tsyringe";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";
import { ChatbotService } from "../../services/implementation/chatbot.service";


@injectable()
export class ChatbotController{
    constructor(@inject("ChatbotService") private chatbotService:ChatbotService){}

    handleMessage:RequestHandler=async(req,res,next)=>{
        try {
             const {query}=req.body
             console.log("s",query)

             if(!query){
                res.status(HttpStatus.BAD_REQUEST).json({success:false,message:HttpResponse.NOT_FOUND})
                return
             }


             const response=await this.chatbotService.getAIResponse(query)

             console.log(response,"hey")
             res.status(HttpStatus.OK).json({success:true,message:"send succeess fully",response})

        } catch (error) {
            
        }
    }

}