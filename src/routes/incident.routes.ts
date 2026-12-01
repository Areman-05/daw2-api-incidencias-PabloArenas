import { Router } from "express";
import { incidentController } from "../controllers/incident.controller.js";

const incidentRouter = Router();

incidentRouter.get("/", (req, res, next) =>
  incidentController.getAll(req, res, next),
);
incidentRouter.get("/:id", (req, res, next) =>
  incidentController.getById(req, res, next),
);
incidentRouter.post("/", (req, res, next) =>
  incidentController.create(req, res, next),
);

export default incidentRouter;
