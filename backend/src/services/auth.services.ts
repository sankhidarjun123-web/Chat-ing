import AppError from "./error.services.js";
import { sendSMS } from "./sms.services.js";
import { isValidPhoneNumber, parsePhoneNumber } from 'libphonenumber-js';
import type { CountryCode } from "libphonenumber-js";
import redis from "../config/redis.config.js";
import { randomInt } from "node:crypto";




export function getPhoneNumber(phone: string, countryCode: CountryCode): string {
    // phone number empty
    if (phone.length === 0) {
        throw new AppError("Phone number is required", 400);
    }

    // country code empty
    if (countryCode.length === 0) {
        throw new AppError("Country code is required", 400);
    }

    // ivalid phone number
    const isValid = isValidPhoneNumber(phone, countryCode);
    if (!isValid) {
        throw new AppError("Phone number isn't valid", 400);
    }


    const phoneNo = parsePhoneNumber(phone, countryCode);
    const phoneNumber = phoneNo.number;

    return phoneNumber;
}



// Service to register new user
export const sendOtp = async (
    phone: string, 
    countryCode: CountryCode
) => {

    const phoneNumber = getPhoneNumber(phone, countryCode);
    const otp = randomInt(100000, 1000000).toString();

    // setting redis for phone number
    await redis.set(`otp:${phoneNumber}`, otp, {
        EX: 120
    });

    // sms with twilio
    await sendSMS(
        phoneNumber,
        `Your verification code is ${otp}`
    );

    return {
        success: true,
        message: "OTP sent successfully",
        phone: phoneNumber
    };
}



// Verifying the otp
export const verifyOtp = async (
    phone: string, 
    countryCode: CountryCode, 
    otp: string
) => {

    const phoneNumber = getPhoneNumber(phone, countryCode);

    const storedOtp = await redis.get(`otp:${phoneNumber}`);

    if(storedOtp && otp.toString() === storedOtp) {
        await redis.del(`otp:${phoneNumber}`);
        return {
            sucess: true,
            message: "Otp correct"
        }
    }

    return {
        success: false,
        message: "Otp invalid or expired"
    }
}