import type {
  CreateIncidentInput,
  IIncident,
} from "../interfaces/incident.interface.js";
import { incidentRepository } from "../repositories/incident.repository.js";
import { AppError } from "../utils/app-error.js";

export class IncidentService {
  getAll(): IIncident[] {
    return incidentRepository.findAll();
  }

  getById(id: number): IIncident {
    const incident = incidentRepository.findById(id);
    if (!incident) {
      throw new AppError("Incidencia no encontrada", 404);
    }
    return incident;
  }

  create(input: CreateIncidentInput): IIncident {
    const existing = incidentRepository.findByTitle(input.title);
    if (existing) {
      throw new AppError("Ya existe una incidencia con ese título", 409);
    }

    return incidentRepository.create(input);
  }

  updateResolved(id: number, resolved: boolean): IIncident {
    const updated = incidentRepository.updateResolved(id, resolved);
    if (!updated) {
      throw new AppError("Incidencia no encontrada", 404);
    }
    return updated;
  }

  delete(id: number): IIncident {
    const incident = incidentRepository.findById(id);
    if (!incident) {
      throw new AppError("Incidencia no encontrada", 404);
    }

    if (!incident.resolved) {
      throw new AppError(
        "No se puede eliminar una incidencia pendiente",
        409,
      );
    }

    const deleted = incidentRepository.deleteById(id);
    if (!deleted) {
      throw new AppError("Incidencia no encontrada", 404);
    }

    return deleted;
  }
}

export const incidentService = new IncidentService();
