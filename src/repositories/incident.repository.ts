import type {
  CreateIncidentInput,
  IIncident,
} from "../interfaces/incident.interface.js";

const incidents: IIncident[] = [
  {
    id: 1,
    title: "Proyector sin señal",
    priority: "high",
    resolved: false,
  },
  {
    id: 2,
    title: "Ratón sustituido",
    priority: "low",
    resolved: true,
  },
];

let nextId = 3;

export class IncidentRepository {
  findAll(): IIncident[] {
    return incidents;
  }

  findById(id: number): IIncident | null {
    return incidents.find((incident) => incident.id === id) ?? null;
  }

  findByTitle(title: string): IIncident | null {
    const normalized = title.trim().toLowerCase();
    return (
      incidents.find(
        (incident) => incident.title.trim().toLowerCase() === normalized,
      ) ?? null
    );
  }

  create(input: CreateIncidentInput): IIncident {
    const incident: IIncident = {
      id: nextId++,
      title: input.title.trim(),
      priority: input.priority,
      resolved: false,
    };

    incidents.push(incident);
    return incident;
  }

  updateResolved(id: number, resolved: boolean): IIncident | null {
    const incident = this.findById(id);
    if (!incident) {
      return null;
    }

    incident.resolved = resolved;
    return incident;
  }

  deleteById(id: number): IIncident | null {
    const index = incidents.findIndex((incident) => incident.id === id);
    if (index === -1) {
      return null;
    }

    const [deleted] = incidents.splice(index, 1);
    return deleted ?? null;
  }
}

export const incidentRepository = new IncidentRepository();
