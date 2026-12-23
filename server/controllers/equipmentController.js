import mongoose from "mongoose";
import equipmentModel from "../models/equipmentModel.js";
import { validateCreateEquipment, validateUpdateEquipment } from "../utils/equipmentValidation.js"
import logger from "../utils/logger.js";

const populateEquipment = async (equipment) => {
    await equipment.populate([
        {path:"createdBy", select: "name email"},
        {path:"updatedBy", select: "name email"},
    ]);
    return equipment;
};

const emitEquipmentEvent = (req, event, data) => {
    const io = req.app.get("io");

    if (!io){
        throw new Error("Socket.io is not initialized");
    }
    io.to("equipment-room").emit(event, data);
};

const validateId = (id) => mongoose.isValidObjectId(id);

const getExpectedVersion = (req, res) => {
    const ifMatch = req.get("If-Match");

    if (!ifMatch){
        res.status(428).json({
            success: false,
            message: "if-Match header is required"
        });

        return null;
    }

    const match = ifMatch.match(/^"(\d+)"$/);

    if (!match){
        res.status(400).json({
            success: false,
            message: `invalid if-Match header. Expected a version such as "0"`
        });
        return null;
    }
    return Number(match[1]);
};


export const createEquipment = async (req, res, next) => {
    try {
        const {error, value} = validateCreateEquipment(req.body);

        if (error){
          logger.warn(`Validation Error: ${error.details[0].message}`);
          return res.status(400).json({
          success: false,
          message: error.details[0].message,
          });
        };

        const equipment = await equipmentModel.create({
            ...value,
            createdBy: req.user._id,
            updatedBy: req.user._id,
        })

        await populateEquipment(equipment);

        res.set("ETag", `"${equipment.__v}"`);

        emitEquipmentEvent(req, "equipment:created", equipment);

        logger.info(`Equipment created: ${equipment._id}`);

          return res.status(201).json({
          success: true,
          message: "Equipment created successfully",
          equipment
          });
    } catch (error) {
         logger.error(`Equipment creation failed: ${error.message}`);
         next(error)
    }
};

export const getAllEquipment = async(req, res, next) => {
    try {
        const equipment = await equipmentModel.find().populate("createdBy", "name email").populate("updatedBy", "name email").sort({createdAt: -1});

          return res.status(200).json({
          success: true,
          count: equipment.length,
          equipment
          });
        
    } catch (error) {
         logger.error(`Error while fetching equipments: ${error.message}`);
         next(error)
    }
};

export const getEquipmentById = async (req, res, next) => {
    try {
        const {id} = req.params;

        if (!validateId(id)){
               return res.status(400).json({
               success: false,
               message: "Invaild equipment ID",
              });
        }

        const equipment = await equipmentModel.findById(id).populate("createdBy", "name email").populate("updatedBy", "name email");

          if (!equipment){
               return res.status(404).json({
               success: false,
               message: "Equipment not found",
              });
        }

        res.set("ETag", `"${equipment.__v}"`);

        return res.status(200).json({
         success: true,
         equipment
        });

    } catch (error) {
         logger.error(`Error while fetching equipment data: ${error.message}`);
         next(error)
    }
};

export const updateEquipment = async(req, res, next) => {

    try {
        const {id} = req.params;

        if (!validateId(id)){
               return res.status(400).json({
               success: false,
               message: "Invaild equipment ID",
              });
        }

        const expectedVersion = getExpectedVersion(req, res);

        if(expectedVersion === null) return;

        const {error, value} = validateUpdateEquipment(req.body);

           if (error){
          logger.warn(`Validation Error: ${error.details[0].message}`);
          return res.status(400).json({
          success: false,
          message: error.details[0].message,
          });
        };
        
        const equipment = await equipmentModel.findById(id);

           if (!equipment){
               return res.status(404).json({
               success: false,
               message: "Equipment not found",
              });
        };

        if (equipment.__v !== expectedVersion){
            return res.status(409).json({
                success: false,
                message: "Equipment was modified by another user. Please refresh."
            });
        }

        Object.assign(equipment, value);
        equipment.updatedBy = req.user._id;

        try {
            await equipment.save();
        } catch (error) {
              if (error.name === "VersionError"){
            return res.status(409).json({
                success: false,
                message: "Equipment was modified by another user. Please refresh and try again"
            });
        }
        throw error;
        }

        await populateEquipment(equipment);

        res.set("ETag", `"${equipment.__v}"`);

        emitEquipmentEvent(req, "equipment:updated", equipment);

        logger.info(`Equipment updated: ${equipment._id}`);

        return res.status(200).json({
                success: true,
                message: "Equipment updated successfully",
                equipment
            });

    } catch (error) {
         logger.error(`Error while updating equipment data: ${error.message}`);
         next(error)
    }
};

export const deleteEquipment = async(req, res, next) => {
    try {
        const {id} = req.params;

          if (!validateId(id)){
               return res.status(400).json({
               success: false,
               message: "Invaild equipment ID",
              });
        }

        const expectedVersion = getExpectedVersion(req, res);

        if (expectedVersion === null) return;

        const equipment = await equipmentModel.findByIdAndDelete({
            _id:id,
            __v:expectedVersion
        });

        if (!equipment){
            const exists = await equipmentModel.exists({_id:id});
            return res.status(exists? 409 : 404).json({
                success:false,
                message:exists?"Equipment was modified by another user":"Equipment not found"
            })
        }

        emitEquipmentEvent(req, "equipment:deleted", {_id:equipment._id.toString()})

        logger.info(`Equipment deleted: ${equipment._id}`);

          return res.status(200).json({
                success: true,
                message: "Equipment deleted successfully",
    
            });
    } catch (error) {
        next(error)
    }
}