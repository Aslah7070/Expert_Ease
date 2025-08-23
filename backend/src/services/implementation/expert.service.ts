import { inject, injectable } from "tsyringe";
import { ExpertRepository } from "../../repositories/implementation/export.repository";
import { IExpert } from "../../interfaces/expert.interface";



@injectable()
export class ExpertService{
    constructor(
       @inject("ExportRepository") private expertRepository:ExpertRepository
    ){}

     async signUpExpert(ExpertData:IExpert){
        return await this.expertRepository.create({
               firstName:ExpertData.firstName,
               lastName:ExpertData.lastName,
               phone:ExpertData.phone,
               profileImage:ExpertData.profileImage,
               profession:ExpertData.profession,
               location:ExpertData.location,
               experience:ExpertData.experience,
               about:ExpertData.about,
               skills:ExpertData.skills,
               languages:ExpertData.languages,
               termsVersion:ExpertData.termsVersion,
               privacyVersion:ExpertData.privacyVersion,
               agreedAt:ExpertData.agreedAt





        })
     }
}