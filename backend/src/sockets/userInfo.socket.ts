import { Namespace } from "socket.io";
import redis from "../config/redis.config.js";



const userInfoSockets = (user: Namespace) => {

    user.on("connection", async (socket) => {

        try {
            await redis.set(`User-status-${socket.id}: `, "online");
            console.log("New User connected: ", socket.id);

            socket.on("disconnect", async () => {

                await redis.del(`User-status-${socket.id}: `);
                console.log("User disconnected: ", socket.id);
            });
        } catch (error) {
            throw error;
        }
    });
}


export default userInfoSockets;