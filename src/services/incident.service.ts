import type { IIncident } from "../interfaces/incident.interface.js";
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
}

export const incidentService = new IncidentService();
