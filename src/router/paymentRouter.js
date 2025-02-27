import { Router } from "express";
import { createPayment, getPayments } from "../controller/paymentController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

let paymentRouter = Router();

paymentRouter.route("/add-payment").post(createPayment);
paymentRouter.route("/get-payments").get(getPayments);

export default paymentRouter;
