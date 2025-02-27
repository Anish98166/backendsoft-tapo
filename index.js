import express from "express";
import userRouter from "./src/router/userRouter.js";
import connectDB from "./src/connectDatabase/connectMongo.js";
import cors from "cors";
import paymentRouter from "./src/router/paymentRouter.js";
import loginRouter from "./src/router/loginRouter.js";
import "dotenv/config";
import { config } from "dotenv";

config();
// make express application
const myApp = express();
const port = 3000;

const allowedOrigins = [
  "https://tapobhumitechno.com",
  "https://www.tapobhumitechno.com",
  "https://api.tapobhumitechno.com",
];

myApp.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);
myApp.options("*", cors());

myApp.use(express.json());

connectDB();

myApp.use("/user", userRouter);
myApp.use("/payment", paymentRouter);
myApp.use("/api", loginRouter);

myApp.listen(port, () => {
  console.log(`express is running at port ${port}`);
});
