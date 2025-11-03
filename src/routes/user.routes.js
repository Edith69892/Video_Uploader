import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { registerUser, login } from "../controllers/user.cotroller.js";
import { log } from "console";

const router =  Router();

router.route("/register").post(upload.single("avatar"), registerUser)
router.route("/login").post(login)

export default router