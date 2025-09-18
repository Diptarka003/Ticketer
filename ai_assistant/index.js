import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import userRoutes from "./routes/user.js"
const app=express()
const PORT=process.env.PORT||3000
app.use(cors())
app.use(express.json())
app.use("api/auth",userRoutes)
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MONGODB connected successfully")
    app.listen(PORT,()=> console.log("Server at https://localhost:3000"))
})
.catch((err)=> console.error("MONGODB error:",err))