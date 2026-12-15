import twilio from "twilio";
import AppError from "./error.services.js";



const client = twilio(
    process.env.TWILIO_ACCOUNT_SID!,
    process.env.TWILIO_AUTH_TOKEN!
);

export const sendSMS = async (
    phoneNo: string,
    message: string
) => {

    try {
        const response = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER!,
            to: phoneNo
        });

        return response;
    } catch (error) {
        if (error instanceof Error && "code" in error) {
            const twilioError = error as Error & {
                code: number;
                message: string;
            };

            if (twilioError.code === 21211) {
                throw new AppError("Invalid mobile number.", 400);
            }

            if (twilioError.code === 21614) {
                throw new AppError("This number cannot receive SMS.", 400);
            }
        }

        throw error;
    }
};
