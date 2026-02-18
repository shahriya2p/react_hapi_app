import Joi from "joi";

export const createContactSchema = Joi.object({
    firstName: Joi.string().min(2).required(),
    lastName: Joi.string().min(2).required(),
    email : Joi.string().email().required(),
    country: Joi.string().allow("", null),
    phone: Joi.string().allow("", null),
    about: Joi.string().allow("", null),
})

export const updateContactSchema = Joi.object({
     firstName: Joi.string().min(2).optional(),
    lastName: Joi.string().min(2).optional(),
    email : Joi.string().email().optional(),
    country: Joi.string().allow("", null),
    phone: Joi.string().allow("", null),
    about: Joi.string().allow("", null),
})