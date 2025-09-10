import { inject, injectable } from "tsyringe";
import { ExpertRepository } from "../../repositories/implementation/export.repository";
import { IExpert } from "../../interfaces/expert.interface";
import { UserRepository } from "../../repositories/implementation/user.repositories";
import { S3MulterFile } from "../../interfaces/multer";

@injectable()
export class ExpertService {
  constructor(
    @inject("ExportRepository") private expertRepository: ExpertRepository,
    @inject("UserRepository") private userRepository: UserRepository
  ) {}

  async signUpExpert(
    ExpertData: IExpert,
    files: { [fieldname: string]: S3MulterFile[] },
    id: string
  ) {
    const user = await this.userRepository.findByUserId(id);
    console.log("u", user);

    if (!user || user.role === "DEV") return null;

    await this.userRepository.findUpdateByUserId(id, { role: "DEV" });

   const skills = ExpertData.skills
  ? JSON.parse(ExpertData.skills as unknown as string)
  : [];

const languages = ExpertData.languages
  ? JSON.parse(ExpertData.languages as unknown as string)
  : [];
    const profileImage = files?.profileImage?.[0]?.location || null;
    const bannerImage = files?.bannerImage?.[0]?.location || null;

    return await this.expertRepository.createExpert({
      email: user.email,
      firstName: ExpertData.firstName,
      lastName: ExpertData.lastName,
      phone: ExpertData.phone,
      profileImage: profileImage || "",
      bannerImage: bannerImage || "",
      profession: ExpertData.profession,
      location: ExpertData.location,
      experience: ExpertData.experience,
      about: ExpertData.about,
      skills: skills,
      languages: languages,
    });
  }

  async findExpertById(id:string){
 try {
        const expert=await this.expertRepository.findById(id)
        console.log("er",expert)
          if(!expert) return null
          
          return expert
 } catch (error) {
   console.log(error)
 }

    
  }
 
}
