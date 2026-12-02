import { NoteInfo } from "@/types/notes"
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"


const useNotes = () => {

  const [notes, setNotes] = useState<NoteInfo[] | []>([])
  const [notesAreLoading, setNotesAreLoading] = useState<boolean>(false)

  useEffect(() => {

    const fetch = async () => {
      setNotesAreLoading(true)

      try {
        let res = await invoke<NoteInfo[]>("list_notes")
        if (res) {
          setNotes(res)
        }

        console.info("res", res)
      } catch (error) {
        console.error(error)
      } finally {
        setNotesAreLoading(false)
      }

    }

    fetch()
  }, [])

  return {
    notesAreLoading,
    notes
  }
}

export default useNotes
