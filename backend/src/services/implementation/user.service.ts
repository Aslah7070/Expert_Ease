import { inject, injectable } from "tsyringe";
import { IUserRepository } from "../../repositories/interfaces/IUserRepository";
import { IUser } from "../../interfaces/user.interface";


@injectable()
export class UserService{
    constructor(
          @inject('UserRepository') private userRepository: IUserRepository,
    ){}

  async getUserByEmail(email: string): Promise< IUser| null> {
    const userData = await this.userRepository.findByEmail(email);
    console.log(userData)

    return userData;
  }

  async me(userId:string){
         const activeUser=await this.userRepository.findByUserId(userId)
         return activeUser

  }
  
}