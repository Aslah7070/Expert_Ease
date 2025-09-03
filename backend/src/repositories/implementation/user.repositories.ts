import { inject, injectable } from "tsyringe";

import { IUserRepository } from "../interfaces/IUserRepository";
import { Connection } from "mongoose";
import { UserSchema } from "../../models/implementation/user.models";
import { BaseRepository } from "../baseRepository";
import { IUser } from "../../interfaces/user.interface";

@injectable()
export class UserRepository
  extends BaseRepository<IUser>
  implements IUserRepository
{
  constructor(@inject("MainConnection") MainDbConnection: Connection) {
    super("User", UserSchema, MainDbConnection);
  }

  async createUser(userData: Partial<IUser>) {
    return await this.create(userData);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await this.findOne({ email });
  }

  async updatePassword(email: string, password: string): Promise<IUser | null> {
    try {
      return await this.findOneAndUpdate(
        { email },
        { password },
        { new: true }
      );
    } catch (error) {
      console.error(error);
      throw new Error("errror while updating the password");
    }
  }


  async findByUserId(userId:string):Promise<IUser|null>{
    return await this.findById(userId)
  }

  
  async findUpdateByUserId(userId:string,data:Partial<IUser>):Promise<IUser|null>{
    return await this.update(userId,data)
  }
}
