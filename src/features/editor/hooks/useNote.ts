import { useEffect, useState } from "react"
import { invoke } from "@tauri-apps/api/core"
import { NoteInfo } from "@/types/notes"

interface Props {
  fileName: string
}

const useNote = ({ fileName }: Props) => {

  const [noteInfo, setNoteInfo] = useState<NoteInfo | null>(null)
  const [noteLoading, setNoteLoading] = useState<boolean>(false)

  useEffect(() => {

    if (fileName === "") {

      const create = async () => {
        setNoteLoading(true)

        try {
          let res = await invoke<NoteInfo>("create_note")
          if (res) {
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

  }, [fileName])


  return {
    noteInfo,
    noteLoading,
  }
}

export default useNote
