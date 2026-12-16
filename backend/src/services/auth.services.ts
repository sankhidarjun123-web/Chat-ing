import AppError from "./error.services.js";
import { sendSMS } from "./sms.services.js";
import { isValidPhoneNumber, parsePhoneNumber } from 'libphonenumber-js';
import type { CountryCode } from "libphonenumber-js";
import redis from "../config/redis.config.js";
import { randomInt } from "node:crypto";
import pool from "../config/postgres.config.js";
import { signToken } from "../config/token.config.js";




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

    // sms with twilio, use after the payments
    /*
    await sendSMS(
        phoneNumber,
        `Your verification code is ${otp}`
    );
    */

    console.log(`The otp for ${phoneNumber} is: `, otp);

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

    if (storedOtp && otp.toString() === storedOtp) {
        await redis.del(`otp:${phoneNumber}`);
        return {
            success: true,
            message: "Otp correct"
        }
    }

    return {
        success: false,
        message: "Otp invalid or expired"
    }
}



// Find the authenticated user's current profile and account information.
export const getUserById = async (userId: string) => {
    const result = await pool.query(`
        SELECT id, phone, country_code, display_name, dob, description,
               profile_image_url, last_seen_at, verified, created_at, updated_at
        FROM public.users
        WHERE id = $1
        LIMIT 1
    `, [userId]);

    const user = result.rows[0];
    if (!user) {
        throw new AppError("User is not registered", 404);
    }

    return user;
};
/*Storing the user mobile number in the database
if it doesn't exists, and sending the jwt signed token
for the session in the application.*/
export const verifyUser = async (
    phone: string, 
    countryCode: CountryCode, 
    verified: boolean
) => {

    try {
        if (!verified) {
            throw new AppError("The user is not verified yet", 422);
        }

        const result = await pool.query(`
        INSERT INTO public.users (phone, country_code, verified)
        VALUES (
          $1,
          $2,
          TRUE
        )
        ON CONFLICT (phone) DO NOTHING
        RETURNING id, phone, country_code, verified
        `, [
            phone,
            countryCode
        ]);

        // The user already existed and insert query skipped it.
        let user = result.rows[0];
        if(result.rows.length === 0) {
            const findRes = await pool.query(`
                SELECT * FROM public.users
                WHERE phone = $1 AND country_code = $2
            `, [phone, countryCode]);

            user = findRes.rows[0];
        }


        const token = signToken(user.id);

        return {
            success: true,
            message: "User verified successfully",
            isNewUser: result.rows.length > 0,
            token
        }
    } catch (error: unknown) {

        if (error instanceof Error) {
            throw error;
        }
    }

}