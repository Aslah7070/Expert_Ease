import { inject, injectable } from "tsyringe";
import { ExpertService } from "../../services/implementation/expert.service";
import { RequestHandler } from "express";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";
import { S3MulterFile } from "../../interfaces/multer";

@injectable()
export class ExpertController {
  constructor(@inject("ExpertService") private expertService: ExpertService) {}

  registerExpert: RequestHandler = async (req, res, next) => {
    try {
      const { _id } = JSON.parse(req.headers["x-user-payload"] as string);
      console.log(_id, "id");
      if (!_id) {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ success: false, message: HttpResponse.UNAUTHORIZED_ACCESS });
      }
      const datas = req.body;
      const files = req.files as {
        [fieldname: string]: S3MulterFile[];
      };
      const regsteredExpert = await this.expertService.signUpExpert(
        datas,
        files,
        _id
      );
      if (regsteredExpert) {
        res
          .status(HttpStatus.OK)
          .json({ success: true, message: "find the user", regsteredExpert });
        return;
      } else {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ success: false, message: HttpResponse.USER_NOT_FOUND });
      }
    } catch (error) {
      console.log(error);
    }
  };

  findExpert: RequestHandler = async (req, res, next) => {
    try {
          const {id}=req.params
         
          if(!id){
            res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.NOT_FOUND})
            return
          }

          const expert=await this.expertService.findExpertById(id)
          if(expert){
            res.status(HttpStatus.OK).json({success:true,message:"accound found it",expert})
            return
          }else{
                res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.NOT_FOUND})
                return
          }
    } catch (error) {
         console.log(error)
    }
  }

  findActiveExpert:RequestHandler = async (req, res, next) => {

   try {

            const {_id}= JSON.parse(req.headers["x-user-payload"] as string)
           const activeUser=await this.expertService.me(_id)
           if(activeUser){
            res.status(HttpStatus.OK).json({success:true,message:"find the expert",activeUser})
            return
           }else{
            return res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.USER_NOT_FOUND})
            
           }  


        } catch (error) {
             console.log(error)
        } 
  }

slotMakeFree: RequestHandler = async (req, res, next) => {
  try {
   
    const { _id } = JSON.parse(req.headers["x-user-payload"] as string);
console.log("id",_id)
    const { data } = req.body

    console.log("data",req.body)

    if (!_id || !Array.isArray(data) || data.length === 0) {
      return res.status(400).json({ message: "Expert ID and data are required" });
    }
    const response = await this.expertService.freeingSlots(_id, data);
    if(response){
      console.log(response)
         return res.status(200).json({
      message: "Slots created/updated successfully",
      data: response,
    });
    }else{
            return res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.USER_NOT_FOUND})
            
           }  
  } catch (error) {
    next(error);
  }
}


findFreeSlots: RequestHandler = async (req, res, next) => {
try {
        const { _id } = JSON.parse(req.headers["x-user-payload"] as string);
console.log("id",_id)
 const response = await this.expertService.findSlots(_id);
    if(response){
      console.log(response)
         return res.status(200).json({
      message: "Slots created/updated successfully",
      slots: response,
    });
    }else{
            return res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.SLOT_NOT_FOUND})
            
   }  
} catch (error) {
  console.log(error)
}
  


}

}
