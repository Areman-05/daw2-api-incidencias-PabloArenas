export type Priority = "low" | "high";

export interface IIncident {
  id: number;
  title: string;
  priority: Priority;
  resolved: boolean;
}

export type CreateIncidentInput = Pick<IIncident, "title" | "priority">;
