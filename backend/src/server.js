import express from "express";
import routes from "./routes/routes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app=express();

app.use(express.json());//middleware
app.use("/api/logs", routes);

connectDB();

app.listen(5001, ()=>{
    console.log("server started on port 5001")
});

