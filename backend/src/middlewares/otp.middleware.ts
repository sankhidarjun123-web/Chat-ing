import type { Request, Response, NextFunction } from "express";
import redis from "../config/redis.config.js";
import { getPhoneNumber } from "../services/auth.services.js";
import AppError from "../services/error.services.js";


// Rate limiter for more than 5 resends on a single mobile device
export const otpCooldown = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {
        const { phone, countryCode } = req.body;

        if (!phone || !countryCode) {
            return next(new AppError("Phone number or country code is missing", 400));
        }

        const phoneNumber = getPhoneNumber(phone, countryCode);

        // incrementing the usage of resend to a particular mobile number
        const otpResends = await redis.incr(`otp_limit:${phoneNumber}`);

        // new mobile number setting the expiry limit to the key
        if (otpResends === 1) {
            await redis.expire(`otp_limit:${phoneNumber}`, 900);
        }

        // limit reach cooldown happens
        if (otpResends > 5) {

            const ttl = await redis.ttl(`otp_limit:${phoneNumber}`);


            return next(new AppError(`You have reached your limit, wait for ${ttl} to resend: `, 429));
        }

        next();
    } catch (error) {
        if (error instanceof Error) {
            next(error);
        }
    }
}