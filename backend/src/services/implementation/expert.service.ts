import { inject, injectable } from "tsyringe";
import { ExpertRepository } from "../../repositories/implementation/export.repository";
import { IExpert } from "../../interfaces/expert.interface";



@injectable()
export class ExpertService{
    constructor(
       @inject("ExportRepository") private expertRepository:ExpertRepository
    ){}

     async signUpExpert(ExpertData:IExpert,files: { [fieldname: string]: Express.Multer.File[] }){

    const skills = ExpertData.skills 
      const languages = ExpertData.languages


      const profileImage = files?.profileImage?.[0]?.path || null;
      const bannerImage = files?.bannerImage?.[0]?.path || null;

        return await this.expertRepository.createExpert({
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
               termsVersion:ExpertData.termsVersion,
               privacyVersion:ExpertData.privacyVersion,
               agreedAt:ExpertData.agreedAt


        })
     }
}