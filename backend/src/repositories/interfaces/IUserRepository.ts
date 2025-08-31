import { IUser } from "../../interfaces/user.interface"

export interface IUserRepository {
    createUser(userData: Partial<IUser>): Promise<IUser>
    findByEmail(email: string): Promise<IUser | null>
    updatePassword(email: string, password: string): Promise<IUser|null>
    findByUserId(userId: string): Promise<IUser|null>

}