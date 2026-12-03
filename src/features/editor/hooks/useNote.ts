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

  useEffect(() => {
    if (noteId !== "") {

      const create = async () => {
        setNoteLoading(true)

        try {
          let res = await invoke<NoteInfo>("find_note", {
            id: noteId,
            project: project ?? ""
          })

          if (res) {
            console.info("res", res)
            setNoteInfo(res)
          }
        } catch (error) {
          console.error(error)
        } finally {
          setNoteLoading(false)
        }
      }

      create()
    }
  }, [noteId])


  const onUpdateNote = debounce(async (id?: string, payload?: Partial<UpdateNote>) => {

    if (!id) return
    console.info("project_id", project)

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
    onUpdateNote,
  }
}

export default useNote
