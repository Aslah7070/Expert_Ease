import chatbotsService from "../services/chatbots.service";



export class ChatbotController{
   static async chatbot(
    query: string,

  ){
      const chatbotResult= await chatbotsService.getBotResponse(query)
      console.log("chatbotResult",chatbotResult)
      return chatbotResult
  }



}