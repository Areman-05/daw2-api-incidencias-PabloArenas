import type { NextFunction, Request, Response } from "express";
import type {
  CreateIncidentInput,
  Priority,
} from "../interfaces/incident.interface.js";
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

function isPriority(value: unknown): value is Priority {
  return value === "low" || value === "high";
}

function parseCreateBody(body: unknown): CreateIncidentInput {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError("El body debe ser un objeto JSON", 400);
  }

  const { title, priority } = body as Record<string, unknown>;

  if (typeof title !== "string") {
    throw new AppError("El título debe ser una cadena de texto", 400);
  }

  const trimmedTitle = title.trim();
  if (trimmedTitle.length === 0) {
    throw new AppError("El título no puede estar vacío", 400);
  }

  if (!isPriority(priority)) {
    throw new AppError('La prioridad debe ser "low" o "high"', 400);
  }

  return {
    title: trimmedTitle,
    priority,
  };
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

  create(req: Request, res: Response, next: NextFunction): void {
    try {
      const input = parseCreateBody(req.body);
      const data = incidentService.create(input);
      res.status(201).json({ data });
    } catch (error) {
      next(error);
    }
  }

  updateResolved(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = parsePositiveIntId(req.params.id);
      const { resolved } = req.body as { resolved?: unknown };

      if (typeof resolved !== "boolean") {
        throw new AppError("El campo resolved debe ser un booleano", 400);
      }

      const data = incidentService.updateResolved(id, resolved);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  }

  delete(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = parsePositiveIntId(req.params.id);
      const data = incidentService.delete(id);
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  }
}

export const incidentController = new IncidentController();
