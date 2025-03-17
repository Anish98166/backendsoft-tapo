import { Router } from "express";
import { login, register, verifyEmail } from "../controller/loginController.js";

import isAuthorization from "../middleware/isAuthorization.js";

const loginRouter = Router();

loginRouter.route("/register").post(register);
loginRouter.route("/verify-email").post(verifyEmail);
loginRouter.route("/login").post(isAuthorization(["superAdmin"]), login);

export default loginRouter;
