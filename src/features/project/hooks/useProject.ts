import { useGlobal } from "@/context/GlobalContext"
import { debounce } from "@/lib/debounce"
import { Project, ProjectUpdate } from "@/types/project"
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"

interface Props {
  id?: string
}

const useProject = ({ id }: Props) => {

  const [project, setProject] = useState<Project | null>(null)
  const [projectIsLoading, setProjectIsLoading] = useState<boolean>(false)
  const { showErrorAlert } = useGlobal()

  useEffect(() => {

    if (id != null) {

      const fetch = async () => {
        setProjectIsLoading(true)

        try {
          let res = await invoke<Project>("find_project_metadata", {
            id: id,
          })

          if (res) {
            setProject(res)
          }
        } catch (error) {
          console.error("error",)
        } finally {
          setProjectIsLoading(false)
        }
      }

      fetch()
    }
  }, [id])

  const onUpdateName = debounce(async (id: string, content: string) => {
    try {
      const res = await invoke<Project>("update_project", {
        id,
        changes: <ProjectUpdate>{
          name: content.trim() === "" ? null : content
        }
      });

      if (res) {
        setProject(res);
      }

    } catch (error) {
      showErrorAlert("Error al actualizar el proyecto");
    }
  }, 2000);

  return {
    project,
    projectIsLoading,
    onUpdateName
  }
}

export default useProject
