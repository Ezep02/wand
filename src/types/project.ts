export type ProjectStatus = "Activo" | "Archivado"

export interface Project {
  id: string
  name: string
  status: ProjectStatus,
  created_at: number,
  updated_at: number
}

export interface ProjectUpdate {
  name?: string | null;
  status?: ProjectStatus;
}
