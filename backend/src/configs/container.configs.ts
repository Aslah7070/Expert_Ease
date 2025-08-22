import { container } from "tsyringe";
import { AuthController } from "../controllers/implementation/auth.controllers";
import { AuthService } from "../services/implementation/auth.service";
import { UserRepository } from "../repositories/implementation/user.repositories";
import mongoose from "mongoose";
import { JwtService } from "../services/implementation/jwt.service";
import { ChatbotController } from "../controllers/implementation/chatbot.controllers";
import { ChatbotService } from "../services/implementation/chatbot.service";
import { ChatbotRepositories } from "../repositories/implementation/chatbot.repositories";
import { UserService } from "../services/implementation/user.service";

export function registerContainer(){

 console.log('Registering dependencies...');
    container.register("MainConnection",{useValue:mongoose.connection})
    container.register("AuthController",{useClass:AuthController})
    container.register("AuthService",{useClass:AuthService})
    container.register("UserService",{useClass:UserService})
    container.register("UserRepository",{useClass:UserRepository})
    container.register("JwtService",{useClass:JwtService})
    container.register("ChatbotController",{useClass:ChatbotController})
    container.register("ChatbotService",{useClass:ChatbotService})
    container.register("ChatbotRepositories",{useClass:ChatbotRepositories})
      console.log('Dependencies registered.'); 
}  