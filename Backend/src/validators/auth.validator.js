const Joi = require('joi');

const signUpSchema = Joi.object({
    username: Joi.string().min(3).max(15).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(3).max(16).required(),
});

const signInSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(3).max(16).required(),
});

const updateProfileSchema = Joi.object({
    username: Joi.string().min(3).max(15).required(),
    email: Joi.string().email().required(),
})


const updatePasswordSchema = Joi.object({
    currentPassword: Joi.string()
        .min(3)
        .max(16)
        .required(),

    newPassword: Joi.string()
        .min(3)
        .max(16)
        .required()
});
module.exports = { signUpSchema, signInSchema, updateProfileSchema, updatePasswordSchema }