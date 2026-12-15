export default class AppError extends Error {
    public readonly statusCode: number;
    public readonly status: 'failed' | 'error';
    public readonly isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);

        this.statusCode = statusCode;
        this.status = String(statusCode).startsWith('4') ? 'failed' : 'error';
        this.isOperational = false;

        // Restores prototype chain (important when targeting older JS versions in TS)
        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}
