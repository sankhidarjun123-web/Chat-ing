import { Server } from "socket.io";
import userInfoSockets from "./userInfo.socket.js";


// Register all different namespaces for server instances
const registerAllSockets = (io: Server) => {

    const userStatus = io.of("/user-status");
    const chat = io.of("/chats");


    userInfoSockets(userStatus);
}


export default registerAllSockets;

