import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadFileOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponsse.js";


const registerUser = asyncHandler(async (req, res, next) => {
    const { userName, email, password } = req.body;

    const exstingUser = await User.findOne({ email })

    if (exstingUser) {
        throw new ApiError(409, "User already exists with this email or username")
    }

    const avatarLocalPath = req.file?.path;

    console.log(avatarLocalPath)

    if (!avatarLocalPath) {
        throw new ApiError(400, "avatar file is required");
    }

    const avatar = await uploadFileOnCloudinary(avatarLocalPath)

    if(!avatar){
        throw new ApiError(400, "Avatar file is required, erro in cludinary");
    }

    const user = await User.create({
        userName,
        email,
        password,
        avatar : {
            url : avatar.url,
            public_id : avatar.public_id
        }
    })

    const createdUser = await User.findById(user?._id).select("-password -refreshToken")
    return res.status(200).json(new ApiResponse(200, "user register successfully.", createdUser))
})

const login = asyncHandler( async (req,res,next) => {

    const {email, password} = req.body

    if(!email){
        throw new ApiError(400, "Email is required.")
    }
    
    //find User using email

    const user = await User.findOne({email})

    if(!user){
        throw new ApiError(400, "User not found.",{})
    }

    const isPasswordCorrect = user.isPasswordMatched(password);

    if(!isPasswordCorrect){
        throw new ApiError(401, "Password incorrect.",{})
    }

    const loggedInUser = await User.findById(user?._id).select("-password -refreshToken");

    return res.status(200).json(new ApiResponse(200, "User logged in successfully.", loggedInUser))
}) 

export {registerUser, login}