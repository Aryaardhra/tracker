import cors from "cors";
import dotenv from "dotenv"

dotenv.config();

const corsConfig = () => {
  return cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept-Version", "If-Match"],
    exposedHeaders: ["X-Total-Count", "Content-Range", "ETag"],
    credentials: true,
    maxAge: 600,
  });
};

export default corsConfig;