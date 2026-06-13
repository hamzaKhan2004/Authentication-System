const jwt = require("jsonwebtoken");
const AppError = require("../utils/appError");
const config = require("../config/config");
const userModel = require("../models/user.model");
const sessionModel = require("../models/session.model");
const bcrypt = require("bcrypt");

const getUserProfileController = async (req, res) => {
    const user = await userModel.findById(req.user.id);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    res.status(200).json({
        message: "User Profile Fetched Successfully",
        user: {
            userId: user._id,
            username: user.username,
            email: user.email,
        },
    })
}

const updateProfileController = async (req, res) => {
    const { username, email } = req.body;

    const updateData = {};

    if (username) {
        const usernameExist = await userModel.findOne({ username });

        if (usernameExist && usernameExist._id.toString() !== req.user.id) {
            throw new AppError("Username already exists", 409);
        }

        updateData.username = username;
    }

    if (email) {
        const emailExist = await userModel.findOne({ email });

        if (emailExist && emailExist._id.toString() !== req.user.id) {
            throw new AppError("Email already exists", 409);
        }

        updateData.email = email;
    }

    const updatedUser = await userModel.findByIdAndUpdate(
        req.user.id,
        updateData,
        { new: true }
    );

    if (!updatedUser) {
        throw new AppError("User not found", 404);
    }

    res.status(200).json({
        message: "Profile updated successfully",
        user: {
            userId: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email
        }
    });
};

const updatePasswordController = async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    const user = await userModel
        .findById(req.user.id)
        .select("+password");

    if (!user) {
        throw new AppError("User not found", 404);
    }

    const isPasswordCorrect = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new AppError("Password is incorrect", 401);
    }

    const hashedNewPassword = await bcrypt.hash(
        newPassword,
        10
    );

    user.password = hashedNewPassword;

    await user.save();

    await sessionModel.updateMany(
        { user: req.user.id },
        { revoked: true }
    );
    res.status(200).json({
        message: "Password updated successfully"
    });
};

module.exports = { getUserProfileController, updateProfileController, updatePasswordController }