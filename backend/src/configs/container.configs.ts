import { container } from "tsyringe";
import { AuthController } from "../controllers/implementation/auth.controller";
import { AuthService } from "../services/implementation/auth.service";
import { UserRepository } from "../repositories/implementation/user.repositories";
import mongoose from "mongoose";
import { JwtService } from "../services/implementation/jwt.service";
import { ChatbotController } from "../controllers/implementation/chatbot.controller";
import { ChatbotService } from "../services/implementation/chatbot.service";
import { ChatbotRepositories } from "../repositories/implementation/chatbot.repositories";
import { UserService } from "../services/implementation/user.service";
import { UserController } from "../controllers/implementation/user.controller";
import { ExpertController } from "../controllers/implementation/expert.controller";
import { ExpertService } from "../services/implementation/expert.service";
import { ExpertRepository } from "../repositories/implementation/export.repository";
import { ExpertSlotsRepository } from "../repositories/implementation/expertSlots.repositories";

export function registerContainer(){

 console.log('Registering dependencies...');
    container.register("MainConnection",{useValue:mongoose.connection})
    container.register("AuthController",{useClass:AuthController})
    container.register("AuthService",{useClass:AuthService})
    container.register("UserService",{useClass:UserService})
    container.register("UserService",{useClass:UserService})
    container.register("UserRepository",{useClass:UserRepository})
    container.register("UserController",{useClass:UserController})
      container.register("ExpertService",{useClass:ExpertService})
    container.register("ExpertController",{useClass:ExpertController})
    container.register("ExportRepository",{useClass:ExpertRepository})
    container.register("ExpertSlotsRepository",{useClass:ExpertSlotsRepository})
  
    container.register("JwtService",{useClass:JwtService})
    container.register("ChatbotController",{useClass:ChatbotController})
    container.register("ChatbotService",{useClass:ChatbotService})
    container.register("ChatbotRepositories",{useClass:ChatbotRepositories})
      console.log('Dependencies registered.'); 
}      