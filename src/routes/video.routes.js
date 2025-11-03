import { Router } from "express";
import { deleteVideo, getAllPublishedVideos, getVideoById, publishVideo, updateVideoDetails, togglePublishedStatus } from "../controllers/video.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.use(verifyJwt);

router.route("/").post(
    upload.fields([
        {
            name: "video",
            maxCount: 1
        },
        {
            name: "thumbnail",
            maxCount: 1
        }
    ]), publishVideo)

router.route("/").get(getAllPublishedVideos)
router.route("/:videoId").get(getVideoById)

router
    .route("/:videoId")
    .patch(upload.single("thumbnail"), updateVideoDetails)
    .delete(deleteVideo)

    router.route("/toggle/publish/:videoId").patch(togglePublishedStatus);

export default router