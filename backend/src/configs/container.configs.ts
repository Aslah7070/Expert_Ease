import { container } from "tsyringe";
import { AuthController } from "../controllers/implementation/auth.controllers";
import { AuthService } from "../services/implementation/auth.service";
import { UserRepository } from "../repositories/implementation/user.repositories";
import mongoose from "mongoose";
import { JwtService } from "../services/implementation/jwt.service";

export function registerContainer(){

 console.log('Registering dependencies...');
    container.register("MainConnection",{useValue:mongoose.connection})
    container.register("AuthController",{useClass:AuthController})
    container.register("AuthService",{useClass:AuthService})
    container.register("UserRepository",{useClass:UserRepository})
    container.register("JwtService",{useClass:JwtService})
      console.log('Dependencies registered.');
}