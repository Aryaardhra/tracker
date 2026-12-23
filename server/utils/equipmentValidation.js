import Joi from "joi";

export const validateCreateEquipment = (data) => {
    const schema = Joi.object({
        name: Joi.string().trim().min(2).max(100).required(),
        type: Joi.string().trim().min(2).max(60).required(),
        status: Joi.string().valid("In use", "Available", "Maintenance").default("Available")
    });
    return schema.validate(data, {
        abortEarly: true,
        stripUnknown: true
    })
};

export const validateUpdateEquipment = (data) => {
    const schema = Joi.object({
        name: Joi.string().trim().min(2).max(100),
        type: Joi.string().trim().min(2).max(60),
        status: Joi.string().valid("In use", "Available", "Maintenance")
    }).min(1);
    return schema.validate(data, {
        abortEarly: true,
        stripUnknown: true
    })
};