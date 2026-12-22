import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./configs/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API running")
});

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
});