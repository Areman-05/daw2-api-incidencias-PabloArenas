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
}

export const incidentService = new IncidentService();
