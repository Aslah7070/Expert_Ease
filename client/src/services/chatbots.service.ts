import { axiosInstance } from "../configs/axios.configs.ts";


class ChatBotService {
  async getBotResponse(query: string): Promise<string> {
    try {
      const response = await axiosInstance.post('/chatbot/message', { query });
      return response.data.message;
    } catch (error) {
      console.error("Error calling chatbot API:", error);
      throw error;
    }
  }
}

export default new ChatBotService();