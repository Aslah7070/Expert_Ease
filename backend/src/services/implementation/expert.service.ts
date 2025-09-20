import { inject, injectable } from "tsyringe";
import { ExpertRepository } from "../../repositories/implementation/export.repository";
import { IExpert } from "../../interfaces/expert.interface";
import { UserRepository } from "../../repositories/implementation/user.repositories";
import { S3MulterFile } from "../../interfaces/multer";
import { toObjectId } from "../../utils/convert-objectId";
import { Types } from "mongoose";
import { ExpertSlotsRepository } from "../../repositories/implementation/expertSlots.repositories";

@injectable()
export class ExpertService {
  constructor(
    @inject("ExportRepository") private expertRepository: ExpertRepository,
    @inject("UserRepository") private userRepository: UserRepository,
    @inject("ExpertSlotsRepository") private expertSlotsRepository: ExpertSlotsRepository
  ) {}

  async signUpExpert(
    ExpertData: IExpert,
    files: { [fieldname: string]: S3MulterFile[] },
    id: string
  ) {
    const user = await this.userRepository.findByUserId(id);
  
console.log("u",user)
    if (!user || user.role === "DEV") return null;

    const skills = ExpertData.skills
      ? JSON.parse(ExpertData.skills as unknown as string)
      : [];

    const languages = ExpertData.languages
      ? JSON.parse(ExpertData.languages as unknown as string)
      : [];
    const profileImage = files?.profileImage?.[0]?.location || null;
    const bannerImage = files?.bannerImage?.[0]?.location || null;

    const expert = await this.expertRepository.createExpert({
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
      userId:toObjectId(id) 
    });

     await this.userRepository.findUpdateByUserId(id, {
    expertId:expert._id as Types.ObjectId,
  });

  return expert;
  }

  async findExpertById(id: string) {
    try {
      const expert = await this.expertRepository.findOne({userId:id});

      if (!expert) return null;

      return expert;
    } catch (error) {
      console.log(error);
    }
  }
  async me(id:string){
    try {
      const expert =await this.expertRepository.findOne({userId:id}) 
         if (!expert) return null;
          console.log("expereiiiiiiiiiiiiiit",expert)
        const populatedData = await this.expertRepository.findExpertById(expert._id as string);

      return populatedData;
    } catch (error) {
       console.log("hoi",error);
    }
  }

async freeingSlots(expertId: string, availabilities: { date: string; time: any[] }[]) {
  try {
    const results = [];
 console.log("up",availabilities)
    for (const availability of availabilities) {
      const { date, time } = availability;
      if (!date || !Array.isArray(time) || time.length === 0) continue;
      const updated = await this.expertSlotsRepository.updateSlotsForDate(expertId, date, time);
      console.log("up",updated)
      results.push(updated);
    }

    if(results.length!==0){
      return results;
    }
    return null
  } catch (error) {
    throw error;
  }
}

async findSlots(expertId:string) {
         

  const datesAndTimes= await this.expertSlotsRepository.findeSlotsForDate(expertId)
  if(datesAndTimes.length!==0){
           return datesAndTimes
  }

  return []
}
}
