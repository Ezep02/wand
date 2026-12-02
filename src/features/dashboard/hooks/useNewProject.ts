import { Project } from "@/types/project"
import { invoke } from "@tauri-apps/api/core"
import { useState } from "react"
import { useNavigate } from "react-router"


const useNewProject = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const navigate = useNavigate()

  const createNewProject = async () => {

    setLoading(true)

    try {
      let res = await invoke<Project>("create_project")
      if (res) {
        navigate(`/project/${res.id}`)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }

  }

  return {
    loading,
    createNewProject,
  }
}

export default useNewProject
