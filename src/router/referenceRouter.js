import { Router } from "express";
import {
  createReference,
  getReference,
} from "../controller/referenceController.js";

const referenceRouter = Router();

referenceRouter.route("/get-ref").get(getReference);
referenceRouter.route("/create-ref").post(createReference);

export default referenceRouter;
