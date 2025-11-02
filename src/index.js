import mongoose  from "mongoose";
import { app } from "./app.js";

const connectDb = async() => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/VideoUplader`);

        app.listen(process.env.PORT, ()=> {
            console.log("server is runing.", process.env.PORT)
        })
    } catch (error) {
        console.log("MongoDB connection Failed:", error); 
    }
}

connectDb()