import userModel from "../model/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt.js"
import { config } from "dotenv";



 export async function register(req,res) {

    const {username,email,password}= req.body


    const isAlreadyRegistered =await userModel.findone({
        $or:[
            {email:email},
            {username:username }
        ]
    })

    if(isAlreadyRegistered){
        res.status(409).json({
            message:"user already exist"
        })
    }
    
    const hashedpassword = bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hashedpassword,
    })

    const accessToken = jwt.sign({
        id:user._id,

    }, config.JWT_SECRET,{
        expiresIn:"15m"
    })
    const refreshToken = jwt.sign({
        id:user._id,

    }, config.JWT_SECRET,{
        expiresIn:"7d"
    })
    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:true,
        samesite:"strict",
        maxAge:7*24*60*60*1000
    })
    res.status(201).json({
        message:"user created successfully ",
        user:{
            username:user.username,
            email:user.email,

        },
       accessToken
    })
}
export async function getMe(req,res) {
    const token = req.header.authorization?.split(" ")[1]

    if(!token){
        return res.status(401).json({
            message:"token not found "
        })
    }
    const decoded = jwt.verify(token ,config.JWT_SECRET)
    const user =  await userModel.findById(decoded.id)
    res.status(200).json({
        message:"user fetched successfully",
        user:{
            username:user.username,
            email:user.email,
        }
    })
}