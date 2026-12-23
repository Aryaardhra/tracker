import express from "express"
import dotenv from "dotenv"
import connectDB from "./configs/db.js";
import corsConfig from "./configs/corsConfig.js";
import errorHandler from "./middlewares/errorHandler.js";
import userRouter from "./routes/userRoute.js";
import cookieParser from "cookie-parser";
import equipmentRouter from "./routes/equipmentRoute.js";
import initializeSocket from "./socket/socket.js";
import http from "http";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(corsConfig());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("API running")
});

app.use("/v1/user", userRouter);
app.use("/v1/equipment", equipmentRouter);

app.use((req, res)=> {
    res.status(404).json({
        success: false,
        message:"Route not found"
    })
});

app.use(errorHandler);

const startServer = async()=>{
    try {
        await connectDB();

        const httpServer = http.createServer(app);
        const io = initializeSocket(httpServer);

        app.set("io", io);

httpServer.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
});

    } catch (error) {
        console.error("Server failed:", error);
        process.exit(1);
    }
};

startServer();

