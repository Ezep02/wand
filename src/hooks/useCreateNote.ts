import { NoteInfo } from "@/types/notes"
import { invoke } from "@tauri-apps/api/core"
import { useState } from "react"
import { createSearchParams, useNavigate } from "react-router"


const useCreateNote = () => {
  const navigate = useNavigate()
  const [creating, setCreating] = useState<boolean>(false)

  const createNote = async (projectId?: string) => {

    try {
      setCreating(true)

      let res = await invoke<NoteInfo>("create_note", {
        project: projectId
      })

      if (res) {
        navigate({
          pathname: `/editor/${res.id}`,
          search: projectId ? `?${createSearchParams({ project: projectId })}` : "",
        })
      }

    } catch (error) {
      console.error("err", error)
    } finally {
      setCreating(false)
    }
  }

  return {
    creating,
    createNote
  }

}

export default useCreateNote
