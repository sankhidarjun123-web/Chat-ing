import { Router } from "express";
import { otpCooldown } from "../middlewares/otp.middleware.js";
import * as AuthControllers from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";


const router = Router();



router.get("/user-info", requireAuth, AuthControllers.getUserInfo);
router.post("/send-otp", otpCooldown, AuthControllers.sendOtp);
router.post("/verify-otp", AuthControllers.verifyOtp);

export default router;
