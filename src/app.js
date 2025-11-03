import mongoose from "mongoose";
import express from "express"
import cookieParser from "cookie-parser";
import cors from "cors";


const app = express()


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(cookieParser());


app.get("/", (req, res) => {
    res.send("Hey")
})

app.listen(3000)

import userRouter from "./routes/user.routes.js"
import videoRouter from "./routes/video.routes.js"

app.use("/api/v1/userss", userRouter)
app.use("/api/v1/videooo", videoRouter)

export { app }