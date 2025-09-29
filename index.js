import express from "express"
import dotenv from "dotenv"
import { connectDatabase } from "./config/connectDatabase.js"
import postRouter from "./routes/postRouter.js"
dotenv.config()
connectDatabase()

const app = express()

app.use(express.json())




app.use("/api/posts",postRouter)

app.listen(process.env.PORT,()=>{
    console.log(`server is running on http://localhost:${process.env.PORT}`);
    
})

