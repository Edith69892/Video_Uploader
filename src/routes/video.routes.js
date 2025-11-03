import { Router } from "express";
import { deleteVideo, publishVideo, updateVideoDetails } from "../controllers/video.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.use(verifyJwt);

router.route("/publishVideo").post(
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

router.route("/:videoId").patch(upload.single("thumbnail"), updateVideoDetails)
.delete(deleteVideo)

export default router