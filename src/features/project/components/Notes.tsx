import { createSearchParams, useNavigate, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import { GoPlus } from "react-icons/go"
import useCreateNote from "@/hooks/useCreateNote"
import { RiLoader2Line } from "react-icons/ri"
import { NoteInfo } from "@/types/notes"
import NoteCard from "@/components/common/NoteCard"

interface Props {
  notes: NoteInfo[]
}

const Notes = ({ notes }: Props) => {
  const navigate = useNavigate()

  const { id: projectId } = useParams<{ id: string }>()
  const { createNote, creating } = useCreateNote()

  const handleRedirect = (noteId: string) => {
    navigate({
      pathname: `/editor/${noteId}`,
      search: projectId ? `?${createSearchParams({ project: projectId })}` : "",
    })
  }

  return (
    <section className="flex flex-col gap-3">

      <div className="flex justify-between">
        <div className="flex flex-col">
          <h2 className="text-sm font-medium tracking-tight text-zinc-100">
            Tus notas
          </h2>
          <p className="text-xs text-zinc-500">
            Todas las ideas y pensamientos que forman parte de este proyecto.
          </p>
        </div>

        <div className="flex gap-1">
          <Button
            className="rounded-full cursor-pointer"
            size="lg"
            onClick={() => createNote(projectId)}
            disabled={creating}
          >
            {creating ? <RiLoader2Line size={16} className="animate-spin" /> : <GoPlus />}
            Nueva nota
          </Button>
        </div>

      </div>


      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onClick={handleRedirect}
          />
        ))}
      </div>
    </section>
  )
}

export default Notes
