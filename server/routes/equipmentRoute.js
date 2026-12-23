import express from "express";
import { createEquipment, deleteEquipment, getAllEquipment, getEquipmentById, updateEquipment } from "../controllers/equipmentController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const equipmentRouter = express.Router();

equipmentRouter.use(authMiddleware);

equipmentRouter.post("/", createEquipment);
equipmentRouter.get("/", getAllEquipment);
equipmentRouter.get("/:id", getEquipmentById);
equipmentRouter.patch("/update/:id", updateEquipment);
equipmentRouter.delete("/delete/:id", deleteEquipment);

export default equipmentRouter;