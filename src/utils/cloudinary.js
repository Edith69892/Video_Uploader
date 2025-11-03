import { v2 as cloudinary } from "cloudinary"
import fs from "fs"
import { ApiError } from "./ApiError.js";
import { response } from "express";
import path from "path";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadFileOnCloudinary = async (fp) => {
    try {
        if (!fp) {
            throw new ApiError(400, "File Path is required.")
        }

        const result = await cloudinary.uploader.upload(fp, { resource_type: "auto" , folder : "Video_Uploader"}, )
        console.log("File uploaded");

        console.log(result.url)

        fs.unlinkSync(fp)
        return response

    } catch (error) {
        console.error(error)
        fs.unlinkSync(fp);
        return null
    }
}

export { uploadFileOnCloudinary }