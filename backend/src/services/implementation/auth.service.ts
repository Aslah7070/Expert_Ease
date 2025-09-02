import { inject, injectable } from "tsyringe";
import { IUserRepository } from "../../repositories/interfaces/IUserRepository";
import { ISignUp, IUser } from "../../interfaces/user.interface";
import { comparePasswords, hashPassword, setRedisData } from "../../helpers/helperFuntion";
import { IJwtService, IPayload } from "../../interfaces/jwt.interface";
import fetchGoogleUser from "../../utils/google.utils";
import { createHttpError } from "../../utils/httpError.utils";
import { HttpStatus } from "../../constants/http.status";
import { HttpResponse } from "../../constants/http.response";
import { generateNanoId } from "../../utils/nanoId.utils";
import { sendResetPasswordEmail } from "../../utils/send-email.utils";
import { redisClient } from "../../configs/redis.configs";

@injectable()
export class AuthService {
  constructor(
    @inject("UserRepository") private UserRepository: IUserRepository,
    @inject("JwtService") private jwtService:IJwtService
  ) {}

  async signup(data: ISignUp) {
    try {
      const { name, email, password, phone } = data;

      const isExisting = await this.UserRepository.findByEmail(email);
      if (isExisting) return false;
      const hashedPassword = await hashPassword(password);
      let user = {
        name,
        email,
        password:hashedPassword,
        phone,
      };
      const createdUser=await this.UserRepository.createUser(user);
      if(!createdUser)return false
            const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.generateAccessToken(createdUser),
        this.jwtService.generateRefreshToken(createdUser),
      ]);
      return {accessToken,refreshToken,user:createdUser}
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async login(email:string,password:string,type:string){
        try {
            const user=await this.UserRepository.findByEmail(email)
            if(!user)return null
            if(!user.isActive){
                throw new Error("you are blocked from this Account")
            }
            
      const isPasswordValid = await comparePasswords(password, user.password);
      if (!isPasswordValid) return null;
            const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.generateAccessToken(user),
        this.jwtService.generateRefreshToken(user),
      ]);

       return { user:user, accessToken, refreshToken };
            
        } catch (error) {
            console.log(error);
            
        }
  }
 async googleAuth(token: string): Promise<{ accessToken: string; refreshToken: string, user:IUser }> {
        const googleUser = await fetchGoogleUser(token);
        if (!googleUser) {
            throw new Error('Invalid credentials');
        }

        console.log("Google user details:", JSON.stringify(googleUser));
        const userExist = await this.UserRepository.findByEmail(googleUser.email);

        if (userExist) {
            const payload = {email:userExist.email,_id:userExist._id,  role: userExist.role, password: userExist.password};
           const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.generateAccessToken(payload),
        this.jwtService.generateRefreshToken(payload),
      ]);
      return {user:userExist,accessToken,refreshToken}
        }
        const user = {
            name: googleUser.given_name,
            email: googleUser.email,
            password: "fghjkl;lkjhgfcdfghj",
        };

        const createdUser = await this.UserRepository.createUser(user);
        if(!createdUser) throw new Error("Account creating with goole failed")

        const payload = {email: createdUser.email,_id:createdUser._id, role: createdUser.role, password: createdUser.password};

   const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.generateAccessToken(payload),
        this.jwtService.generateRefreshToken(payload),
      ]);
      return {user:createdUser,accessToken,refreshToken}
    }

      async verifyForgotPassword(
        email: string
    ): Promise<{ status: number; message: string }> {
        const isExist = await this.UserRepository.findByEmail(email);

        if (!isExist) {
            throw createHttpError(HttpStatus.NOT_FOUND, HttpResponse.USER_NOT_FOUND);
        }
        const token = generateNanoId();
          const redisKey = `user:register:${token}`;
      await setRedisData(
        redisKey,
        {
          email,
          password:isExist.password
        },
        300
      );

        if (!redisKey) {
            throw createHttpError(HttpStatus.INTERNAL_SERVER_ERROR, HttpResponse.SERVER_ERROR);
        }
        await sendResetPasswordEmail(isExist.email, token);

        return {
            status: HttpStatus.OK,
            message: HttpResponse.RESET_LINK_SENT,
        };
    }


  async getResetPassword(
        token: string,
        password: string
    ): Promise<{ status: number; message: string }> {
        const getEmail = await redisClient.get(token);
        if (!getEmail) {
            throw createHttpError(HttpStatus.NOT_FOUND, HttpResponse.NO_TOKENS);
        }

        const hashedPassword = await hashPassword(password);

        const updateUser = await this.UserRepository.updatePassword(getEmail,hashedPassword);
        if (!updateUser) {
            throw createHttpError(HttpStatus.INTERNAL_SERVER_ERROR, HttpResponse.SERVER_ERROR);
        }

        await redisClient.del(token);

        return {
            status: HttpStatus.OK,
            message: HttpResponse.PASSWORD_RESET_SUCCESS,
        };
    }
    
     async verifyAccessToken(token: string): Promise<IPayload> {
    try {
      const decoded = await this.jwtService.verifyJwtToken(token);

      if (!decoded) {
        throw new Error('Token verification failed');
      }
      return decoded;
    } catch (error) {
      throw error;
    }
  }


  
  async refreshTokens(refreshToken: string): Promise<{
    accessToken: string;
    decodedToken: IPayload;
  }> {
    try {
      const decoded = await this.jwtService.verifyJwtToken(refreshToken);
      if (!decoded) {
        throw new Error('Refresh token verification failed');
      }

      const newAccessToken = await this.jwtService.generateAccessToken({
        email: decoded.email,
        role: decoded.role,
        password:decoded.password,
        _id:decoded._id
      });

      return {
        accessToken: newAccessToken,
        decodedToken: decoded,
      };
    } catch (error) {
      throw error;
    }
  }


  //     async refreshAccessToken( token: string) {

  //       if (!token) {
  //           throw createHttpError(HttpStatus.NOT_FOUND, HttpResponse.NO_TOKENS);
  //       }

  //      const decoded = await this.jwtService.verifyJwtToken(token);
  //       if (!decoded) {
  //           throw createHttpError(HttpStatus.NO_CONTENT, HttpResponse.INVALID_TOKEN);
  //       }

  // const newAccessToken = await this.jwtService.generateAccessToken({
  //       email: decoded.email,
  //       role: decoded.role,
  //       password:decoded.password,
  //       _id:decoded._id
  //     });
  //  const newRefreshToken=await this.jwtService.generateRefreshToken({
  //    email: decoded.email,
  //       role: decoded.role,
  //       password:decoded.password,
  //       _id:decoded._id
  //  })
     
  //    return {
  //       accessToken: newAccessToken,
  //       refreshToken: newRefreshToken,
  //     };

  //   }


}
