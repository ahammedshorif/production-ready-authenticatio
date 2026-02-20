import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js";

import userRoute from "./routes/user.js"

const port=process.env.PORT || 3000
const app = express();
dotenv.config()

await connectDb();

app.use(express.json());


app.use("/api/v1",userRoute)

app.get("/",(req,res)=>{
    console.log("hello /");
    res.json({
        mes:"hello test"
    })
})

app.listen(port,()=>{
    console.log("server listening on port 3000")
})