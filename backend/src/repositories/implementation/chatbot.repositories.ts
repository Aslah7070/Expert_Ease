import axios from "axios";
import { fallbackAnswers } from "../../constants/fallbacks";
import { IChatbot } from "../interfaces/IchatbotRepository";



export class ChatbotRepositories{
    constructor(){}
  



    async getFallbackResponse(query:string):Promise<string>{
               const lowerQuery = query.toLowerCase();
                if (
      lowerQuery.includes('price') ||
      lowerQuery.includes('cost') ||
      lowerQuery.includes('plan')
    ) {
      return fallbackAnswers.pricing;
    } else if (
      lowerQuery.includes('feature') ||
      lowerQuery.includes('do') ||
      lowerQuery.includes('offer')
    ) {
      return fallbackAnswers.features;
    } else if (lowerQuery.includes('trial') || lowerQuery.includes('free')) {
      return fallbackAnswers.trial;
    } else if (
      lowerQuery.includes('support') ||
      lowerQuery.includes('help') ||
      lowerQuery.includes('contact')
    ) {
      return fallbackAnswers.support;
    } else if (
      lowerQuery.includes('mobile') ||
      lowerQuery.includes('app') ||
      lowerQuery.includes('phone')
    ) {
      return fallbackAnswers.mobile;
    } else if (
      lowerQuery.includes('setup') ||
      lowerQuery.includes('start') ||
      lowerQuery.includes('begin')
    ) {
      return fallbackAnswers.setup;
    } else {
      return fallbackAnswers.default;
    }
  };

  async generateAnswer({moleToUser,GEMINI_API_KEY,EXPERTEASE_SYSTEM_PROMPT,query}:IChatbot):Promise<string>{
    const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1/${moleToUser}:generateContent?key=${GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: `${EXPERTEASE_SYSTEM_PROMPT}\n\nUser question: ${query}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 200,
          },
        }
      );

      const result = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      return result || this.getFallbackResponse(query);
  }
    

}