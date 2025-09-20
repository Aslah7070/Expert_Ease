







import { Connection } from "mongoose";
import { inject, injectable } from "tsyringe";
import { BaseRepository } from "../baseRepository";
import {  IExpertSlots } from "../../interfaces/expert.interface";
import { IExpertSlotsRepository } from "../interfaces/IExpertSlotsRepositories";
import { ExpertSlotsSchema } from "../../models/implementation/expert-availability.model";


@injectable()
export class ExpertSlotsRepository extends BaseRepository<IExpertSlots> implements IExpertSlotsRepository {
    constructor(
        @inject("MainConnection") MainDbConnection:Connection
    ){
        super("ExpertSlots",ExpertSlotsSchema,MainDbConnection)
    }

async updateSlotsForDate(expertId: string, date: string, slots: any[]): Promise<IExpertSlots> {
 
  const updated = await this.findOneAndUpdate(
    { expertId, date },
    { slots },
    { upsert: true }
  );

  return updated!; 
}
async findeSlotsForDate(expertId: string) {
 
  return await this.findAll({expertId:expertId})
}
       
}







