import {Server} from "socket.io";
import jwt from "jsonwebtoken";
//import {parse} from "cookie";
//import cookie from "cookie"
import userModel from "../models/userModel.js";
import logger from "../utils/logger.js";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const cookie = require("cookie");

const initializeSocket = (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL,
            credentials: true
        }
    });

    io.use(async(socket, next) => {
        try {
            const cookieHeader = socket.handshake.headers.cookie;

            if(!cookieHeader){
                return next(new Error("Authentication required"))
            }

            const cookies = cookie.parse(cookieHeader);
            const token = cookies.accessToken;

            if(!token){
              return next(new Error("Authentication required"))
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );
            
            if(!decoded.exp){
              return next(new Error("Authentication required"))
            }

            const user = await userModel.findById(decoded.id).select("_id");

            if(!user){
              return next(new Error("User not found"))
            }

            socket.data.userId = user._id.toString();
            socket.data.tokenExpiresAt = decoded.exp*1000;

            next();
        } catch (error) {
            logger.warn(`Socket authentication failed: ${error.message}`);
            next(new Error("Invalid or expired authentication"))
        }
    });

    io.on("connection", (socket) => {
        logger.info(`Socket connected: ${socket.id}`);

        socket.join("equipment-room");

        const remainingTime = socket.data.tokenExpiresAt - Date.now();

        if (remainingTime <= 0){
            socket.disconnect(true);
            return;
        }

        const expiryTimer = setTimeout(()=>{
            logger.info(`Socket token expired: ${socket.id}`);
            socket.disconnect(true);
        }, remainingTime);

        socket.on("disconnect", (reason) => {
            clearTimeout(expiryTimer);

            logger.info(`Socket disconnected: ${socket.id}, reason:${reason}`)
        })
    });
    return io;
};

export default initializeSocket;