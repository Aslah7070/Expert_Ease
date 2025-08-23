import { IExpert } from "../../interfaces/expert.interface"

export interface IExpertRepository {
    createExpert(expertData: Partial<IExpert>): Promise<IExpert>
    // findByEmail(email: string): Promise<IExpert | null>
    // updatePassword(email: string, password: string): Promise<IExpert|null>

}