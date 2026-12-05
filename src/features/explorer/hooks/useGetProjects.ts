import { Project } from "@/types/project"
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"


const useGetProjects = () => {

  const [projectList, setProjectList] = useState<Project[] | []>([])
  const [projectAreLoading, setProjectAreLoading] = useState<boolean>(false)

  useEffect(() => {
    const fetch = async () => {
      setProjectAreLoading(true)

      try {
        let res = await invoke<Project[]>("list_projects")
        if (res) {
          setProjectList(res)
        }

      } finally {
        setProjectAreLoading(false)
      }
    }

    fetch()
  }, [])

  return {
    projectList,
    projectAreLoading
  }
}

export default useGetProjects
