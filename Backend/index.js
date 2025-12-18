import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/connectDB.js"
import cookieParser from "cookie-parser"
import authRouter from "./route/authRoute.js"


const port = process.env.PORT
const app = express()
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth", authRouter)

app.get("/", (req, res)=>{
    res.send("Hello From Server")
})

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
    connectDb()
})