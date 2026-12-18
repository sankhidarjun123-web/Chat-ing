import { Socket, Server } from "socket.io";
import AppError from "../../services/error.services.js";
import { verifyToken } from "../../config/token.config.js";



const checkSocketAuth = (io: Server) => {

    io.use(async (socket: Socket, next) => {

        try {

            const token = socket.handshake.auth.token;

            if (!token || typeof token !== "string") {

                return next(new AppError("Unauthorized", 401));
            }

            const payload = verifyToken(token);

            socket.data.userId = payload.userId;

            next();
        } catch (error) {
            return next(
                new AppError("Invalid or expired authentication token", 401)
            );
        }
    });
}


export default checkSocketAuth;