const app = require("./src/app");
const config = require("./src/config/config");
const connectDB = require("./src/config/db")

const PORT = config.PORT || "8000";

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT} \nhttp://localhost:${PORT}`);
})