import { axiosInstance } from "../configs/axios.configs.ts";


class ChatBotService {
  async getBotResponse(query: string): Promise<string> {
    try {
            console.log("Error calling");
      const response = await axiosInstance.post('/chatbot/message', { query });
      return response.data.response;
    } catch (error) {
      console.error("Error calling chatbot API:", error);
      throw error;
    }
  }
}

export default new ChatBotService();