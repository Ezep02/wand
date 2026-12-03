export interface NoteInfo {
  id: string
  title?: string
  updated_at: number
  created_at: number
  favorite: boolean
  pinned: boolean
  project?: string
  tags: string[]
}

export interface Note {
  info: NoteInfo
  content: string
  created_at: number
  archived: boolean
}

export interface UpdateNote {
  title?: string
  favorite?: boolean
  pinned?: boolean
  project?: string
}

