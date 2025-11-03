import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { registerUser, login, logout, getUser } from "../controllers/user.cotroller.js";
import { log } from "console";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router =  Router();

router.route("/register").post(upload.single("avatar"), registerUser)
router.route("/login").post(login)
router.route("/logout").post(verifyJwt,logout)
router.route("/getUser").get(verifyJwt,getUser)

export default router