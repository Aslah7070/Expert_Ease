import { Connection } from "mongoose";
import { inject, injectable } from "tsyringe";
import { ExpertSchema } from "../../models/implementation/expert.model";
import { IExpertRepository } from "../interfaces/IExpertRepository";
import { BaseRepository } from "../baseRepository";
import { IExpert } from "../../interfaces/expert.interface";


@injectable()
export class ExpertRepository extends BaseRepository<IExpert> implements IExpertRepository {
    constructor(
        @inject("MainConnection") MainDbConnection:Connection
    ){
        super("Expert",ExpertSchema,MainDbConnection)
    }

    async createExpert(expertData:Partial<IExpert>){
      return await this.create(expertData)
    }

    async findExpertById(expertId:string){
        return await this.findByIdAndPopulate(expertId,["userId"])
    }

       
}