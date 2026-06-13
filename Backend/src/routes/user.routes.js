const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const { getUserProfileController, updateProfileController, updatePasswordController } = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { updateProfileSchema, updatePasswordSchema } = require("../validators/auth.validator");
const validate = require("../middleware/validate.middleware");


const userRouter = express.Router();


/**
 * GET /api/user/profile
 */
userRouter.get("/profile", authMiddleware, asyncHandler(getUserProfileController));

/**
 * PATCH /api/user/profile for username and email
 */
userRouter.patch("/profile", validate(updateProfileSchema), authMiddleware, asyncHandler(updateProfileController));

/**
 * PATCH /api/user/password 
 */
userRouter.patch("/password", validate(updatePasswordSchema), authMiddleware, asyncHandler(updatePasswordController));

module.exports = userRouter;