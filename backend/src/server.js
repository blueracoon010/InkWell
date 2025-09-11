import express from "express";
import routes from "./routes/routes.js"

const app=express()

app.use("/api/logs", routes)


app.listen(5001, ()=>{
    console.log("server started on port 5001")
});