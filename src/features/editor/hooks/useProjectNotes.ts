import { NoteInfo } from "@/types/notes"
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"

interface Props {
  project: string
}

const useProjectNotes = ({ project }: Props) => {
  const [projectNotes, setProjectNotes] = useState<NoteInfo[] | []>([])
  const [projectNotesAreLoading, setProjectNotesAreLoading] = useState<boolean>(false)

  useEffect(() => {

    if (project !== "") {

      const fetch = async () => {
        try {
          setProjectNotesAreLoading(true)

          let res = await invoke<NoteInfo[]>("list_notes", {
            project: project
          })

          if (res) {
            setProjectNotes(res)
          }

        } catch (error) {
          console.error(error)
        } finally {
          setProjectNotesAreLoading(false)
        }
      }

      fetch()
    }

  }, [project])

  return {
    projectNotes,
    projectNotesAreLoading
  }
}

export default useProjectNotes
