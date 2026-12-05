import { NoteInfo } from "@/types/notes"
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"

interface Props {
  project?: string
}

const useGetNotes = ({ project }: Props) => {

  const [loadingNotes, setLoadingNotes] = useState<boolean>(false)
  const [notes, setNotes] = useState<NoteInfo[] | []>([])

  useEffect(() => {

    const fetch = async () => {

      try {
        setLoadingNotes(true)

        let res = await invoke<NoteInfo[]>("list_notes", {
          project: project ?? ""
        })

        if (res) {
          setNotes(res)
        }

      } finally {
        setLoadingNotes(false)
      }
    }

    fetch()
  }, [project])

  return {
    loadingNotes,
    notes
  }
}

export default useGetNotes
