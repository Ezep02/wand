import { useEffect, useState } from "react"
import { invoke } from "@tauri-apps/api/core"
import { NoteInfo, UpdateNote } from "@/types/notes"
import { debounce } from "@/lib/debounce"

interface Props {
  noteId: string
  project?: string
}

const useNote = ({ noteId, project }: Props) => {

  const [noteInfo, setNoteInfo] = useState<NoteInfo | null>(null)
  const [noteLoading, setNoteLoading] = useState<boolean>(false)
  const [noteContent, setNoteContent] = useState<string>("")
  const [noteContentLoading, setNoteContentLoading] = useState<boolean>(false)

  useEffect(() => {
    if (noteId !== "") {

      const fetch = async () => {
        setNoteLoading(true)

        try {
          let res = await invoke<NoteInfo>("find_note_metadata", {
            id: noteId,
            project: project ?? ""
          })

          if (res) {
            setNoteInfo(res)
          }
        } finally {
          setNoteLoading(false)
        }
      }

      fetch()
    }
  }, [noteId])

  useEffect(() => {
    if (noteId !== "") {

      const fetch = async () => {
        setNoteContentLoading(true)

        try {
          let res = await invoke<string>("read_note_content", {
            id: noteId,
            project: project ?? ""
          })

          if (res) {
            setNoteContent(res)
            console.info("content", res)
          }
        } finally {
          setNoteContentLoading(false)
        }
      }

      fetch()
    }
  }, [noteId])


  const onUpdateNote = debounce(async (id?: string, payload?: Partial<UpdateNote>) => {

    if (!id) return

    try {
      let res = await invoke<NoteInfo>("update_note", {
        id,
        changes: { ...payload },
        project: project,
      });

      if (res) {
        setNoteInfo(res)
      }

    } catch (error) {
      console.error(error)
    }
  }, 4000)

  return {
    noteInfo,
    noteLoading,
    noteContent,
    noteContentLoading,
    onUpdateNote,
  }
}

export default useNote
