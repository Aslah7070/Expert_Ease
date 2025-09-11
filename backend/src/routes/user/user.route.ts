
import express from "express"
import { container } from "tsyringe"
import { UserController } from "../../controllers/implementation/user.controller"
import { AuthMiddleware } from "../../middlewares/verify-token.middleware"
import { JwtService } from "../../services/implementation/jwt.service"
const user=express.Router()

const userController=container.resolve<UserController>("UserController")
// const authMiddleware = new AuthMiddleware(new JwtService());
const authMiddleware = container.resolve(AuthMiddleware);

user.use(authMiddleware.handle)
user.get("/",userController.findActiveUser)



export {user}