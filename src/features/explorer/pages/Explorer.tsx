import ProjectCard from "../components/ProjectCard";
import NoteDetails from "@/components/dialogs/NoteDetails";
import useGetProjects from "../hooks/useGetProjects";
import useGetNotes from "@/hooks/useGetNotes";
import { useNavigate } from "react-router";
import NoteCard from "@/components/common/NoteCard";
import { CardsSkeleton } from "@/components/common/CardSkeleton";


const Explorer = () => {

  const { projectAreLoading, projectList } = useGetProjects()
  const { loadingNotes, notes } = useGetNotes({})

  const navigate = useNavigate()

  return (
    <div className="p-10 flex flex-col gap-10 lg:p-10 min-h-screen">

      <section className="flex flex-col gap-3">

        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-medium text-zinc-200">Últimos proyectos</h2>
          <p className="text-xs text-zinc-600">Ordenados por última actualización.</p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {

            projectAreLoading ? (
              <CardsSkeleton count={4} />
            ) : Array.isArray(projectList) && projectList.length > 0 ? (
              projectList.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  handleRedirect={() => navigate(`/project/${project.id}`)}
                />
              ))
            ) : (
              <ProjectCard
                project={{
                  id: "example-project",
                  name: "Mi primer proyecto",
                  created_at: Date.now(),
                  updated_at: Date.now(),
                  status: "Activo",
                }}
              />
            )}
        </div>
      </section>

      <section className="flex flex-col gap-3">

        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-medium text-zinc-200">Tus notas</h2>
          <p className="text-xs text-zinc-600">Todas tus ideas y pensamientos en un solo lugar.</p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {
            loadingNotes ? (
              <CardsSkeleton count={3} />
            ) : Array.isArray(notes) && notes.length > 0 ? (
              <>
                {notes.map((note) => (
                  <NoteDetails
                    noteId={note.id}
                    key={note.id}
                    children={
                      <NoteCard note={note} />
                    }
                  />
                ))}
              </>
            ) : (
              <NoteCard
                note={{
                  id: "example-note",
                  title: "Bienvenido a tus notas",
                  created_at: Date.now(),
                  updated_at: Date.now(),
                  favorite: true,
                  pinned: true,
                  project: undefined,
                  tags: ["Bienvenida", "Ideas", "Personal"],
                }}
              />)
          }
        </div>
      </section>
    </div>
  );
}

export default Explorer
