import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

function getErrorStatus(err: unknown): number | undefined {
  if (typeof err !== "object" || err === null) {
    return undefined;
  }

  if ("status" in err && typeof err.status === "number") {
    return err.status;
  }

  if ("statusCode" in err && typeof err.statusCode === "number") {
    return err.statusCode;
  }

  return undefined;
}

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  const status = getErrorStatus(err);
  if (status === 400) {
    res.status(400).json({ error: "El body debe ser un objeto JSON válido" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
}
