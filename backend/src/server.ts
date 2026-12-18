import 'dotenv/config';
import express from "express";
import cors from "cors";
import http from "http";

// Routes
import systemRoutes from "./routes/system.route.js";
import authRoutes from "./routes/auth.route.js";

// Middlewares
import globalErrorHandler from "./middlewares/error.middleware.js";

// Redis
import { connectRedis, disconnectRedis } from './config/redis.config.js';

// Sockets
import { createSocketServer } from './config/socket.config.js';
import registerAllSockets from './sockets/index.js';
import checkSocketAuth from './sockets/middlewares/auth.socket.middleware.js';

const app = express();
const PORT = process.env.PORT || 5671;


app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Api calls
app.use("/api/health", systemRoutes);
app.use("/api/phone", authRoutes);

// Global middleware handler
app.use(globalErrorHandler);

const httpServer = http.createServer(app);

// Server starting and redis connections
const startServer = async () => {

    try {

        // connecting redis
        await connectRedis();


        // socket server starting and returning it's instance
        const io = createSocketServer(httpServer);
        checkSocketAuth(io);
        registerAllSockets(io);

        // server starting and listening on port
        httpServer.listen(PORT, () => {
            console.log(`Server running live on: http:/localhost:${PORT}/`);
        });


        /* Whenever the server is shutdown, the redis is disconnected
        first then shutdown happens.*/
        const shutdown = async () => {
            console.log("Shutting down server....");
            io.close(async () => {

                try {
                await disconnectRedis();  // disconnecting redis
                console.log("Redis disconnected!");
                process.exit(0);
                } catch (error) {
                    console.error("Error occured while shutting down: ", error);
                    process.exit(1);
                }
            });

        }

        process.on("SIGTERM", shutdown);
        process.on("SIGINT", shutdown);
    } catch (error) {
        console.error("Error occured in server processes: ", error);
        process.exit(1);
    }
}

startServer();
