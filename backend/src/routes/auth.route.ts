import { Router } from "express";
import { otpCooldown } from "../middlewares/otp.middleware.js";
import * as AuthControllers from "../controllers/auth.controller.js";


const router = Router();



router.post("/send-otp", otpCooldown, AuthControllers.sendOtp);
router.post("/verify-otp", AuthControllers.verifyOtp);

export default router;
