


import express from "express"
import { ChatbotController } from "../../controllers/implementation/chatbot.controllers";
import { container } from "tsyringe";
const chatbot=express.Router()

const chatbotController = container.resolve<ChatbotController>('ChatbotController');

chatbot.post("/message",chatbotController.handleMessage)

export {chatbot}