import { LogIn } from "lucide-react";
import { config } from "./config.js";
import mongoose from "mongoose"

async function connectTodb(){
    await mongoose.connect(config.MONGO_URI)
    console.log("connect to db");
    
}

export default connectTodb