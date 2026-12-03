import { useState } from "react"
import { createSearchParams, useNavigate, useParams } from "react-router"
import Checkbox from "@/components/common/Checkbox"
import { mockNotes } from "@/mocks/notes"
import { FaRegStar } from "react-icons/fa6"
import { Button } from "@/components/ui/button"
import { GoPlus } from "react-icons/go"
import { VscPinned } from "react-icons/vsc";
import useCreateNote from "@/hooks/useCreateNote"
import { RiLoader2Line } from "react-icons/ri"


const Notes = () => {
  const navigate = useNavigate()

  const { id: projectId } = useParams<{ id: string }>()
  const [selected, setSelected] = useState<string[]>([])

  const { createNote, creating } = useCreateNote()

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )

  const handleRedirect = (noteId: string) => {
    navigate({
      pathname: `/editor/${noteId}`,
      search: projectId ? `?${createSearchParams({ project: projectId })}` : "",
    })
  }

  return (
    <section className="flex flex-col gap-3 max-w-5xl">

      <div className="flex justify-between">
        <div>
          <h2 className="text-zinc-50">Notas</h2>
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

      <ul className="flex flex-col gap-1">
        {mockNotes.map((note) => (
          <li
            key={note.id}
            className="flex items-start gap-3 rounded-xl cursor-pointer px-4 py-3 bg-[#0D0D0D]  hover:bg-zinc-900/40 transition-colors"
            onClick={() => handleRedirect(note.id)}
          >
            <span onClick={(e) => e.stopPropagation()} className="cursor-default">
              <Checkbox
                checked={selected.includes(note.id)}
                onChange={() => toggle(note.id)}
              />
            </span>

            <div
              className="flex flex-col gap-1.5 cursor-pointer min-w-0"
            >
              <span className="font-medium text-zinc-50">
                {note.title ?? "Sin título"}
              </span>

              <div className="flex gap-1">
                {note.favorite && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-md bg-[#111111] px-2 py-0.5 text-xs text-zinc-500">
                    <FaRegStar />
                    Favorita
                  </span>
                )}

                {note.pinned && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-md bg-[#111111] px-2 py-0.5 text-xs text-zinc-500">
                    <VscPinned />
                    Fijado
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Notes
