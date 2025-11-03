import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"

export const verifyJwt = asyncHandler(async (req,res,next)=>{
    const token = req.cookies?.accessToken || req.headers?.authorization?.replace("Bearer ", "");

    const  decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decodeToken?._id).select("-password -refreshToken")

    req.user = user;

    next();
})