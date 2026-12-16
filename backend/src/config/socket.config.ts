import { Server } from "socket.io";
import type { Server as HttpServer } from "http";


let io: Server | null = null;


// Server initilizations
export const createSocketServer = (httpServer: HttpServer) => {

    if(io) {
        throw new Error("The socket server is already initialized!");
    }

    io = new Server(httpServer, {
        cors: {
            origin: "*",
            methods: ['GET', 'POST']
        }
    });

    return io;
}


export const getIO = () => {

    if(!io) {
        throw new Error("Socket server has not been initialized");
    }

    return io;
}