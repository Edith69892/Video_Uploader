import mongoose from "mongoose";
import express from "express"

const app = express()


app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.get("/", (req,res) => {
    res.send("Hey")
})

app.listen(3000)

import userRouter from "./routes/user.routes.js"

app.use("/api/v1/userss", userRouter)

export {app}