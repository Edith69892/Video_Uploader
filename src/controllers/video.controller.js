import { getVideoDurationInSeconds } from "get-video-duration";
import { Video } from "../models/video.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadFileOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { v2 as cloudinary } from "cloudinary";

const publishVideo = asyncHandler(async (req, res, next) => {
    const { title, description } = req.body;

    const videoPath = req.files?.video?.[0]?.path;
    const thumbnailPath = req.files?.thumbnail?.[0]?.path;

    if (!videoPath) {
        throw new ApiError(400, "Video required.");
    }
    if (!thumbnailPath) {
        throw new ApiError(400, "Thumbnail required.");
    }

    const duration = await getVideoDurationInSeconds(videoPath)
    const uploadVideo = await uploadFileOnCloudinary(videoPath);
    const uploadThumbnail = await uploadFileOnCloudinary(thumbnailPath);

    if (!uploadVideo || !uploadThumbnail) {
        throw new ApiError(400, "Upload video unsuccessful")
    }
    console.log(uploadVideo);


    const video = await Video.create({
        video: {
            url: uploadVideo.url,
            public_id: uploadVideo.public_id
        },
        thumbnail: {
            url: uploadThumbnail.url,
            public_id: uploadThumbnail.public_id
        },
        title,
        description,
        owner: req.user._id,
        duration,
        isPublished: true
    })

    return res.status(200).json(new ApiResponse(200, "Video upload successfully", video))
})

const updateVideoDetails = asyncHandler(async (req, res, next) => {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (video?.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(401, "You don't have permission to update this video because you're not the owner.")
    }

    const oldThumbnailId = video.thumbnail.public_id
    const thumbnailPath = req.file?.path
    let newThumbnail = null;

    if (thumbnailPath) {
        newThumbnail = await uploadFileOnCloudinary(thumbnailPath)
    }

    if (newThumbnail) {
        video.thumbnail = {
            url: newThumbnail.url,
            public_id: newThumbnail.public_id
        }
    }

    if (req.body.title) video.title = req.body.title;
    if (req.body.description) video.description = req.body.description;

    await video.save();

    //delete old thumbnail

    if (newThumbnail && oldThumbnailId) {
        try {
            await cloudinary.uploader.destroy(oldThumbnailId)
        } catch (error) {
            console.error("Error deleting old thumbnail:", error.message);
        }
    }

    return res.status(200).json(new ApiResponse(200, "Video updated successfully."))
})


const deleteVideo = asyncHandler(async (req, res, next) => {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (video?.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(401, "You don't have permission to delete this video because you're not the owner.")
    }

    await cloudinary.uploader.destroy(video.video.public_id, { resource_type: "video" });
    await cloudinary.uploader.destroy(video.thumbnail.public_id);

    await Video.findByIdAndDelete(videoId);

    return res.status(200).json(new ApiResponse(200, "Deleted successfully."))
})

const getAllPublishedVideos = asyncHandler(async (req, res, next) => {
    const publishVideos = await Video.find({ isPublished: true })
        .sort({ createdAt: -1 })
        .populate("owner", "avatar userName")

    return res.status(200).json(new ApiResponse(200, "Published videos fetched successfully", publishVideos))
})

const getVideoById = asyncHandler(async (req, res, next) => {
    const { videoId } = req.params;

    const video = await Video.findById(videoId).populate("owner", "userName avatar");

    if (!video) {
        throw new ApiError(404, "Video not found");
    }
    return res.status(200).json(new ApiResponse(200, "Video fetched successfully.", video))
})


const togglePublishedStatus = asyncHandler(async (req, res, next) => {
    const { videoId } = req.params;

    const video = await Video.findById(videoId)

    if (video?.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(401, "You have no access of update the video details because you are not owner.")
    }

    const toggledVideo = await Video.findByIdAndUpdate(
        video._id,
        { $set: { isPublished: !video.isPublished } },
        { new: true }
    );

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                toggledVideo,
                "Video publish status toggled successfully."
            )
        );
})

const searchVideo = asyncHandler(async (req, res, next) => {
    const { query } = req.query;

    if (!query) {
        throw new ApiError(400, "Search query required");
    }

    const videos = await Video.find({
        isPublished: true,
        $or: [
            { title: { $regex: query, } },
            { description: { $regex: query } }
        ]
    }).populate("owner", "avatar userName")

    return res.status(200).json(new ApiResponse(200, "Search results fetched successfully.", videos))

})

export { publishVideo, updateVideoDetails, deleteVideo, getAllPublishedVideos, getVideoById, togglePublishedStatus, searchVideo }