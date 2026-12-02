import { useState } from "react"
import { Button } from "@/components/ui/button"
import useNotes from "../../hooks/useNotes"
import Checkbox from "@/components/common/Checkbox"
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { useNavigate } from "react-router";

const NotesTable = () => {
  const [selectedNotes, setSelectedNotes] = useState<string[]>([])
  const { notesAreLoading, notes } = useNotes()
  const navigate = useNavigate()


  const allSelected =
    notes.length > 0 && selectedNotes.length === notes.length

  const toggleNote = (id: string) => {
    setSelectedNotes((prev) =>
      prev.includes(id)
        ? prev.filter((noteId) => noteId !== id)
        : [...prev, id]
    )
  }

  const toggleAll = () => {
    setSelectedNotes(allSelected ? [] : notes.map((note) => note.id))
  }

  return (
    <div className="w-full overflow-x-auto overflow-y-auto">
      <table className="w-full text-sm text-left">
        <colgroup>
          <col className="w-[5%]" />  {/* Checkbox */}
          <col className="w-[45%]" /> {/* Título */}
          <col className="w-[10%]" /> {/* Proyecto */}
          <col className="w-[10%]" /> {/* Tags */}
          <col className="w-[10%]" /> {/* Creación */}
          <col className="w-[15%]" /> {/* Actualización */}
          <col className="w-[5%]" />  {/* Acción */}
        </colgroup>

        <thead>
          <tr>
            <th className="px-5 py-4">
              <Checkbox checked={allSelected} onChange={toggleAll} />
            </th>
            <th className="px-5 py-4 font-medium text-zinc-500">Título</th>
            <th className="px-5 py-4 font-medium text-zinc-500">Proyecto</th>
            <th className="px-5 py-4 font-medium text-zinc-500">Tags</th>
            <th className="px-5 py-4 font-medium text-zinc-500 whitespace-nowrap">
              Fecha de creación
            </th>
            <th className="px-5 py-4 font-medium text-zinc-500 whitespace-nowrap">
              Última actualización
            </th>
            <th className="px-5 py-4 font-medium text-zinc-500 text-right">
              Acción
            </th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr
              key={note.id}
              className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors"
            >
              <td className="px-5 py-4">
                <Checkbox
                  checked={selectedNotes.includes(note.id)}
                  onChange={() => toggleNote(note.id)}
                />
              </td>

              <td className="px-5 py-4 font-medium text-zinc-900 dark:text-zinc-100">
                {note.title}
              </td>

              <td className="px-5 py-4">
                {note.project ? (
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {note.project}
                  </span>
                ) : (
                  <span className="text-zinc-400 italic">
                    Sin asignar
                  </span>
                )}
              </td>

              <td className="px-5 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>

              <td className="px-5 py-4 text-zinc-500 whitespace-nowrap">
                {note.pinned}
              </td>

              <td className="px-5 py-4 text-zinc-500 whitespace-nowrap">
                {note.modified}
              </td>

              <td className="px-5 py-4 text-right">
                <Button
                  size="icon"
                  className="rounded-md cursor-pointer hover:bg-zinc-900/40"
                  variant="secondary"
                  aria-label={`Editar ${note.title}`}
                  onClick={() => navigate(`/editor/${note.id}`)}
                >
                  <HiOutlineArrowUpRight size={20} />
                </Button>
              </td>
            </tr>
          ))}

          {notes.length === 0 && (
            <tr>
              <td colSpan={7} className="py-12 text-center text-zinc-500">
                No hay notas para mostrar.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default NotesTable
