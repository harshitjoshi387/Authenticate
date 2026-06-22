import express from "express"
import authController from "../controller/auth.controller.js"


const authRouter = express.Router()

authRouter.post("/register",authController.register)


authRouter.get("/get-me",authController.getme)



export default authRouter