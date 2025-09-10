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
          console.log("__",id)
          if(!id){
            res.status(HttpStatus.NOT_FOUND).json({success:false,message:HttpResponse.NOT_FOUND})
            return
          }

          const expert=await this.expertService.findExpertById(id)
          console.log("_+",expert)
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
}
