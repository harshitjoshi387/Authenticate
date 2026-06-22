import mongoose from "mongoose"

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        unique:[true,"username must be unique"]

    },
    email:{
        type:string,
        required:[true,"email is required"]
    },
    password:{
        type:string,
        required:[true, "password is required"]

    }
})

const user = mongoose.model('user',userSchema)

export default user
