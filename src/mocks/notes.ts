import type { NoteInfo } from "@/types/notes"

const DAY = 24 * 60 * 60 * 1000
const ago = (days: number, hours = 0) => Date.now() - days * DAY - hours * 60 * 60 * 1000

export const mockNotes: NoteInfo[] = [
  {
    id: "ideas-wand.md",
    title: "Ideas para wand",
    modified: ago(0, 2),
    favorite: true,
    pinned: true,
    project: "wand",
    tags: ["rust", "tauri", "ideas"],
  },
  {
    id: "apuntes-discreta.md",
    title: "Apuntes de Discreta",
    modified: ago(1),
    favorite: false,
    pinned: false,
    project: "Facultad",
    tags: ["facultad", "matemática"],
  },
  {
    id: "compras-semana.md",
    title: "Compras de la semana",
    modified: ago(3),
    favorite: false,
    pinned: true,
    tags: ["personal"],
  },
  {
    id: "rodeo-endpoints.md",
    title: "Endpoints pendientes de Rodeo",
    modified: ago(5, 4),
    favorite: true,
    pinned: false,
    project: "Rodeo",
    tags: ["go", "backend", "mercadopago", "pendiente"],
  },
  {
    id: "lectura-hexagonal.md",
    title: "Notas sobre arquitectura hexagonal",
    modified: ago(12),
    favorite: false,
    pinned: false,
    project: "Estudio",
    tags: ["arquitectura", "go"],
  },
  // Casos borde: sin título, sin proyecto, sin tags
  {
    id: "sin-guardar.md",
    modified: ago(30),
    favorite: false,
    pinned: false,
    tags: [],
  },
]
