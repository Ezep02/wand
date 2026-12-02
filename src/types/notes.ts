export interface NoteInfo {
  id: string
  title?: string
  modified: number
  favorite: boolean
  pinned: boolean
  project?: string
  tags: string[]
}

export interface Note {
  info: NoteInfo
  content: string
  created: number
  archived: boolean
}

