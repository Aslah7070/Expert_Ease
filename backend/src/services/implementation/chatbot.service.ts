import { inject, injectable } from "tsyringe";
import { IUserRepository } from "../../repositories/interfaces/IUserRepository";
import { env } from "../../configs/env.configs";
import { ChatbotRepositories } from "../../repositories/implementation/chatbot.repositories";
import { EXPERTEASE_SYSTEM_PROMPT } from "../../constants/geminiPrompts";



@injectable()
export class ChatbotService{
    constructor(@inject("ChatbotRepositories") private chatbotRepositories:ChatbotRepositories){}
    
     
   async getAIResponse(query:string){
         if(!env.GEMINI_API_KEY){
 console.warn('No Gemini API key found, using fallback responses');
      return this.chatbotRepositories.getFallbackResponse(query);
         }

         try {
            const moleToUser=env.MODEL_TO_USER
            const GeminDatas={moleToUser,GEMINI_API_KEY:env.GEMINI_API_KEY,EXPERTEASE_SYSTEM_PROMPT,query}
              return await  this.chatbotRepositories.generateAnswer(GeminDatas)

         } catch (error) {
            
         }
   }

}