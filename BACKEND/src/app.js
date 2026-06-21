
const express = require("express");
const authRouter = require("./routers/auth_router");
const cookieParser = require("cookie-parser");
const cors = require("cors");

//instance
const app = express();

//middleWare
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", // set the frontEnd URL
    credentials: true //to read the token we need to make it true.
}))


app.use("/auth", authRouter);


module.exports = app;