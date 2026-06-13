const express = require("express");
const { signUpController, signInController, refreshTokenController, logOutController, getMeController } = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");
const { signInSchema, signUpSchema } = require("../validators/auth.validator");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../utils/asyncHandler");
const authRouter = express.Router();


/**
 * POST /api/auth/sign-up
 */
authRouter.post("/sign-up", validate(signUpSchema), asyncHandler(signUpController));

/**
 * GET /api/auth/get-me
 */
authRouter.get("/get-me", authMiddleware, asyncHandler(getMeController))

/**
 *  GET /api/auth/refresh-token
 */
authRouter.get("/refresh-token", asyncHandler(refreshTokenController))

/**
 * POST /api/auth/sign-in
 */
authRouter.post("/sign-in", validate(signInSchema), asyncHandler(signInController));

/**
 * GET /api/auth/logout
 */
authRouter.get("/logout", asyncHandler(logOutController));


module.exports = authRouter;