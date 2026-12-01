import type { NextFunction, Request, Response } from "express";
import { incidentService } from "../services/incident.service.js";
import { AppError } from "../utils/app-error.js";

function parsePositiveIntId(rawId: string | undefined): number {
  if (rawId === undefined) {
    throw new AppError("El ID debe ser un entero positivo", 400);
  }

  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("El ID debe ser un entero positivo", 400);
  }

  return id;
}

export class IncidentController {
  getAll(_req: Request, res: Response, next: NextFunction): void {
    try {
      const data = incidentService.getAll();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  }

  getById(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = parsePositiveIntId(req.params.id);
      const data = incidentService.getById(id);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  }
}

export const incidentController = new IncidentController();
