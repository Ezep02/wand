import { createSearchParams, useNavigate, useParams } from "react-router"
import useProject from "../hooks/useProject"
import NotesSidebar from "../components/NotesSidebar"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import Notes from "../components/Notes"
import useGetNotes from "@/hooks/useGetNotes"
import Breadcrumbs from "@/components/common/Breadcrumbs"

const Project = () => {

  const { id } = useParams<{ id: string }>()
  const { project, onUpdateName } = useProject({ id: id, })
  const { notes } = useGetNotes({ project: project?.id ?? "" })

  const navigate = useNavigate()

  const handleRedirect = (noteId: string) => {
    navigate({
      pathname: `/editor/${noteId}`,
      search: project?.id ? `?${createSearchParams({ project: project.id, name: project.name })}` : "",
    })
  }

  return (
    <div className="flex min-h-screen">

      <NotesSidebar />

      <div className="flex-1 py-10 px-5 min-w-0 flex flex-col gap-10">
        <Breadcrumbs items={
          [
            {
              label: "Biblioteca",
              to: `/explorer`
            },
            {
              label: `${project?.name ?? "Este proyecto"}`
            }
          ]
        } />
        <header className="flex flex-col gap-2">
          <input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              if (!project) return;
              onUpdateName(project.id, e.target.value);
            }}

            autoFocus
            className="text-4xl outline-none font-semibold text-gray-200 placeholder-zinc-700"
            placeholder="Dale un nombre al proyecto.."
            defaultValue={project?.name}
          />

          <div className="flex gap-3 text-zinc-700">
            <span className="text-sm">
              {project?.created_at
                ? `Creado hace ${formatDistanceToNow(new Date(project.created_at * 1000), {
                  locale: es,
                })}`
                : "-"}
            </span>
            *
            <span className="text-sm">
              {project?.updated_at
                ? `Última actualización hace ${formatDistanceToNow(new Date(project.updated_at * 1000), {
                  locale: es,
                })}`
                : "-"}
            </span>
          </div>
        </header>

        <Notes
          notes={notes}
          handleRedirect={handleRedirect}
          projectId={project?.id ?? ""}
        />
      </div>
    </div>
  )
}

export default Project
