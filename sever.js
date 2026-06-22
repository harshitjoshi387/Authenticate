import app from "./src/app.js"
import connectTodb from "./src/config/db.js"
connectTodb()

app.listen (3000,()=>{
    console.log("server is running on port 3000")
})