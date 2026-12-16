import type { Request, Response, NextFunction } from "express";
import AppError from "../services/error.services.js";
import * as AuthServices from "../services/auth.services.js";



// GET: /api/phone/user-info
export const getUserInfo = async (
    _req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = await AuthServices.getUserById(res.locals.userId as string);
        res.status(200).json({
            success: true,
            registered: true,
            user
        });
    } catch (error) {
        return next(error);
    }
}


// POST: /api/phone/send-otp
export const sendOtp = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {

        const { phone, countryCode } = req.body;

        if (!phone || !countryCode) {
            return next(new AppError("Phone number or country code is missing", 400));
        }

        const sentOtp = await AuthServices.sendOtp(phone, countryCode);

        res.status(200).json(sentOtp);
    } catch (error) {
        return next(error);
    }
}


// POST: /api/phone/verify-otp
export const verifyOtp = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {

        const { phone, countryCode, otp } = req.body;

        if (!phone || !countryCode) {
            return next(new AppError("Phone number or country code is missing", 400));
        }

        if (!otp) {
            return next(new AppError("Otp not received", 400));
        }

        const verified = await AuthServices.verifyOtp(phone, countryCode, otp);

        if (!verified.success) {
            return next(new AppError("Otp incorrect", 400));
        }

        /* Verifying if user already exists, if not the phone number is saved in the records
        and also it generates the token for the users whether exists or not*/
        const verifyUser = await AuthServices.verifyUser(phone, countryCode, verified.success);

        res.status(verifyUser?.isNewUser ? 201 : 200).json({
            success: true,
            message: "Otp verified!",
            userSaved: verifyUser?.isNewUser,
            token: verifyUser?.token
        });

    } catch (error) {
        return next(error);
    }
}