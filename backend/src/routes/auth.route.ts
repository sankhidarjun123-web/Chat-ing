import { Router } from "express";
import { otpCooldown } from "../middlewares/otp.middleware.js";



const router = Router();



router.post("/send-otp", otpCooldown);


export default router;
