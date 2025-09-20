import { IExpert } from "../../interfaces/expert.interface"

export interface IExpertRepository {
    createExpert(expertData: Partial<IExpert>): Promise<IExpert>

}