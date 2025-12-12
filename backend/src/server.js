import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import statusRoutes from "./routes/statusRoutes.js";
import Status from "./models/Status.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
connectDb();

const PORT = 5000;


app.get("/",(req,res)=>{
    res.send("Server running...")
})

app.use("/api/status",statusRoutes)
//testing
app.get("/test-insert",async(req,res)=>{
    const doc = await Status.create({
       url: "https://google.com",
    status: "UP",
    latency: 101
    });
    res.json(doc);
})

app.listen(PORT,()=>{
    console.log(`🚀 Server is running on port ${PORT}`);
    
})