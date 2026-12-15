import "dotenv/config";
import jwt, { type SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
}

const JWT_EXPIRES: NonNullable<SignOptions["expiresIn"]> =
    (process.env.JWT_EXPIRES || "7d") as NonNullable<SignOptions["expiresIn"]>;

// Sign a token to a user
export const signToken = (userId: string): string => {
    return jwt.sign(
        { userId },
        JWT_SECRET,
        {
            expiresIn: JWT_EXPIRES
        }
    );
};

// Verify the token
export const verifyToken = (token: string) => {

    const isValid = jwt.verify(token, JWT_SECRET);

    return isValid;
} 