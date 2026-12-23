import express from "express"
import dotenv from "dotenv"
import connectDB from "./configs/db.js";
import corsConfig from "./configs/corsConfig.js";
import errorHandler from "./middlewares/errorHandler.js";
import userRouter from "./routes/userRoute.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

await connectDB();

app.use(corsConfig());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("API running")
});

app.use("/v1/user", userRouter);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
});