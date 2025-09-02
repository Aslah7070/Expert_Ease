import { inject, injectable } from "tsyringe";
import { ExpertRepository } from "../../repositories/implementation/export.repository";
import { IExpert } from "../../interfaces/expert.interface";
import { UserRepository } from "../../repositories/implementation/user.repositories";
import { S3MulterFile } from "../../interfaces/multer";



@injectable()
export class ExpertService{
    constructor(
       @inject("ExportRepository") private expertRepository:ExpertRepository,
       @inject("UserRepository" ) private userRepository:UserRepository
    ){}

     async signUpExpert(ExpertData:IExpert,files: { [fieldname: string]: S3MulterFile[] },id:string){
      

      const user= await this.userRepository.findByUserId(id)
      console.log("u",user)
      if(!user){
         return null
      }

    const skills = ExpertData.skills 
    const languages = ExpertData.languages

console.log("pooor",files?.profileImage)
console.log("pr",files)
      const profileImage = files?.profileImage?.[0]?.location || null;
      const bannerImage = files?.bannerImage?.[0]?.location || null;
 


        return await this.expertRepository.createExpert({
               email:user.email,
               firstName:ExpertData.firstName,
               lastName:ExpertData.lastName,
               phone:ExpertData.phone,
               profileImage:profileImage||"",
               bannerImage:bannerImage||"",
               profession:ExpertData.profession,
               location:ExpertData.location,
               experience:ExpertData.experience,
               about:ExpertData.about,
               skills:skills,
               languages:languages,


        })
     }
}