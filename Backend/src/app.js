const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const errorMiddelware = require("./middleware/error.middleware");
const notFound = require("./middleware/notFound.middleware");
const userRouter = require("./routes/user.routes");
const app = express();

app.use(helmet());
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));


// All routes are here 
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

// For random routes
app.use(notFound)
//For handling error middelware
app.use(errorMiddelware);


module.exports = app;