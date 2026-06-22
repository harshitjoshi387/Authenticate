import userModel from "../model/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt.js"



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

    const token = jwt.sign({
        id:user._id,

    }, config.JWT_SECRET,{
        expiresIn:"7d"
    })
    res.status(201).json({
        message:"user created successfully ",
        user:{
            username:user.username,
            email:user.email,

        },
        token
    })
}