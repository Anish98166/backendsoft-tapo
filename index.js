import express from "express";
import userRouter from "./src/router/userRouter.js";
import connectDB from "./src/connectDatabase/connectMongo.js";
import cors from "cors";
import paymentRouter from "./src/router/paymentRouter.js";
import loginRouter from "./src/router/loginRouter.js";
import "dotenv/config";
import { config } from "dotenv";
import referenceRouter from "./src/router/referenceRouter.js";

config();
const myApp = express();
const port = 3000;

const allowedOrigins = [
  "https://tapobhumitechno.com",
  "https://www.tapobhumitechno.com",
  "https://api.tapobhumitechno.com",
];

myApp.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `CORS policy denies ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    exposedHeaders: ["Content-Length", "Authorization"],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  })
);
myApp.options("*", cors());

myApp.use(express.json());

connectDB();

myApp.use("/user", userRouter);
myApp.use("/payment", paymentRouter);
myApp.use("/api", loginRouter);
myApp.use("/ref", referenceRouter);

myApp.listen(port, () => {
  console.log(`express is running at port ${port}`);
});
