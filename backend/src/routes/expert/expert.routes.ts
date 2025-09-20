


import express from "express"
import { container } from "tsyringe"
import { ExpertController } from "../../controllers/implementation/expert.controller"
import { AuthMiddleware } from "../../middlewares/verify-token.middleware"
import { upload } from "../../middlewares/file.middleware"
const expert =express.Router()

const expertController=container.resolve<ExpertController>("ExpertController")
const authMiddleware = container.resolve(AuthMiddleware);
expert.use(authMiddleware.handle)
expert.post(
  "/create",
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "bannerImage", maxCount: 1 },
  ]),
  expertController.registerExpert
);
expert.get("/me", expertController.findActiveExpert); 
expert.get("/slots", expertController.findFreeSlots);
expert.get("/:id", expertController.findExpert);
expert.post("/slots", expertController.slotMakeFree);


export {expert}