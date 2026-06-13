const bcrypt = require("bcrypt")
const userModel = require("../models/user.model");
const sessionModel = require("../models/session.model");
const AppError = require("../utils/appError");
const config = require("../config/config")
const jwt = require("jsonwebtoken");

//Sign-up Or Register Controller
const signUpController = async (req, res) => {
    const { username, email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const existingUser = await userModel.findOne({ $or: [{ email }, { username }] });

    if (existingUser) {
        throw new AppError("Username or Email already exists", 409)
    }

    const user = await userModel.create({ username, email, password: hashedPassword });

    if (!user) {
        throw new AppError("User not created", 500)
    }

    const session = await sessionModel.create({
        user: user._id,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    });

    const refreshToken = jwt.sign(
        {
            id: user._id,
            sessionId: session._id
        },
        config.JWT_REFRESH_SECRET,
        {
            expiresIn: "7d"
        }
    );

    session.refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await session.save();

    const accessToken = jwt.sign({
        id: user._id,
        sessionId: session._id
    }, config.JWT_SECRET, {
        expiresIn: "15m",
    })


    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 //7 days
    })


    res.status(201).json({ message: "User Registered Successfully", user: { username: user.username, email: user.email }, accessToken })
}

//Get-Me Controller to get user info
const getMeController = async (req, res) => {


    const user = await userModel.findById(req.user.id);

    if (!user) {
        throw new AppError("Username not found", 404)
    }

    res.status(200).json({
        message: "User fetched successfully",
        user: {
            username: user.username,
            email: user.email
        }
    })

}

// Refresh Token Controller to get the refresh token
const refreshTokenController = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        throw new AppError("Refresh token not found", 401)
    }

    const decoded = jwt.verify(
        refreshToken,
        config.JWT_REFRESH_SECRET
    );

    const session = await sessionModel.findOne({
        _id: decoded.sessionId,
        revoked: false
    });

    if (!session) {
        throw new AppError("Invalid session", 401)
    }


    const isValid = await bcrypt.compare(
        refreshToken,
        session.refreshTokenHash
    );


    if (!isValid) {
        throw new AppError("Invalid refresh token", 401)
    }


    const accessToken = jwt.sign(
        {
            id: decoded.id,
            sessionId: session._id
        },
        config.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    );


    const newRefreshToken = jwt.sign(
        {
            id: decoded.id,
            sessionId: session._id
        },
        config.JWT_REFRESH_SECRET,
        {
            expiresIn: "7d"
        }
    );


    session.refreshTokenHash = await bcrypt.hash(
        newRefreshToken,
        10
    );

    await session.save();


    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });


    return res.status(200).json({
        message: "Token refreshed successfully",
        accessToken
    });

};

//Sign-In Or Login Controller
const signInController = async (req, res) => {
    const { email, password } = req.body;
    const isUserExist = await userModel.findOne({ email }).select("+password");

    if (!isUserExist) {
        throw new AppError("Email don't exists", 400)
    };

    const checkPassword = await bcrypt.compare(password, isUserExist.password);
    if (!checkPassword) {
        throw new AppError("Incorrect Password", 400);
    }

    const session = await sessionModel.create({
        user: isUserExist._id,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    })

    const refreshToken = jwt.sign(
        { id: isUserExist._id, sessionId: session._id }, config.JWT_REFRESH_SECRET, { expiresIn: "7d" }
    );

    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);

    session.refreshTokenHash = refreshTokenHash;
    await session.save();

    const accessToken = jwt.sign({
        id: isUserExist._id,
        sessionId: session._id,
    }, config.JWT_SECRET, { expiresIn: "15m" })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json({ message: "Loggin Successfully", user: { username: isUserExist.username, email: isUserExist.email }, accessToken })

}

// Logout Controller
const logOutController = async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        throw new AppError("Refresh token not found", 401)
    }

    const decoded = jwt.verify(
        refreshToken,
        config.JWT_REFRESH_SECRET
    );

    const session = await sessionModel.findOne({
        _id: decoded.sessionId,
        revoked: false
    })

    if (!session) {
        // return res.status(400).json({
        //     message: "Invalid refresh token"
        // })

        throw new AppError("Invalid refresh token", 400)
    }

    session.revoked = true;
    await session.save();
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
    });

    res.status(200).json({
        message: "Logged out successfully"
    })
}


module.exports = { signUpController, getMeController, refreshTokenController, signInController, logOutController }