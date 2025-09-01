


import express from "express"
import { container } from "tsyringe"
import { ExpertController } from "../../controllers/implementation/expert.controller"
const expert =express.Router()

const expertController=container.resolve<ExpertController>("ExpertController") 

expert.post("/create",expertController.registerExpert)