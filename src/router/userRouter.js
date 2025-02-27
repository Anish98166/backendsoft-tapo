import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getSingleUserController,
  readAllUserController,
  updateUserController,
} from "../controller/userController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

let userRouter = Router();

userRouter.route("/add-user").post(createUserController);
userRouter.route("/get-users").get(readAllUserController);

userRouter.route("/update-user/:id").patch(updateUserController);
userRouter.route("/get-single-user/:id").get(getSingleUserController);
userRouter.route("/delete-user/:id").delete(deleteUserController);

export default userRouter;
