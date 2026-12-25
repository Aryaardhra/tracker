import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
import logger from "../utils/logger.js";

const getCookie = (cookieHeader, name) => {
  const cookies = cookieHeader.split(";");

  const cookie = cookies.find((item) => {
    return item.trim().startsWith(`${name}=`);
  });

  return cookie
    ? decodeURIComponent(cookie.trim().substring(name.length + 1))
    : null;
};

const initializeSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {
      const cookieHeader = socket.handshake.headers.cookie;

      if (!cookieHeader) {
        return next(new Error("Authentication required"));
      }

      const token = getCookie(cookieHeader, "accessToken");

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!decoded.exp) {
        return next(new Error("Authentication required"));
      }

      const user = await userModel.findById(decoded.id).select("_id");

      if (!user) {
        return next(new Error("User not found"));
      }

      socket.data.userId = user._id.toString();
      socket.data.tokenExpiresAt = decoded.exp * 1000;

      next();
    } catch (error) {
      logger.warn(`Socket authentication failed: ${error.message}`);
      next(new Error("Invalid or expired authentication"));
    }
  });

  io.on("connection", (socket) => {
    logger.info(`Socket connected: ${socket.id}`);

    socket.join("equipment-room");

    const remainingTime = socket.data.tokenExpiresAt - Date.now();

    if (remainingTime <= 0) {
      socket.disconnect(true);
      return;
    }

    const expiryTimer = setTimeout(() => {
      logger.info(`Socket token expired: ${socket.id}`);
      socket.disconnect(true);
    }, remainingTime);

    socket.on("disconnect", (reason) => {
      clearTimeout(expiryTimer);

      logger.info(`Socket disconnected: ${socket.id}, reason:${reason}`);
    });
  });
  return io;
};

export default initializeSocket;
