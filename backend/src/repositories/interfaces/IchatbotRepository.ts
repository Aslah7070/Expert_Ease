import { IUser } from "../../interfaces/user.interface"


export type IChatbot={
    moleToUser:string|undefined,
    GEMINI_API_KEY:string,
    EXPERTEASE_SYSTEM_PROMPT:string,
    query:string
}
export interface IChatbotRepository {
    getFallbackResponse(chatbots: Partial<IChatbot>): Promise<IUser>
    generateAnswer(chatbots: Partial<IChatbot>): Promise<IUser>
 
}