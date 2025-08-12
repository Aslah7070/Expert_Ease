import { IUser } from "../../interfaces/user.interface"

export interface IUserRepository {
    createUser(userData: Partial<IUser>): Promise<IUser>
    // findByEmailOrCompanyName(email: string, companyName: string): Promise<IUser | null>
    findByEmail(email: string): Promise<IUser | null>
    updatePassword(email: string, password: string): Promise<IUser|null>
    // updateRequest(companyId: string, isApproved: string): Promise<IUser | null>
    // updateStatus(companyId: string, isActive: boolean): Promise<IUser | null>
    // storeResetToken(email: string, resetToken: string, resetTokenExpiry: Date): Promise<void>
    // findAll(query: Record<string, any>): Promise<IUser[]>; 
    // findById(id: string): Promise<IUser | null>
}