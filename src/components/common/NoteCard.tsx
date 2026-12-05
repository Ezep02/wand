import { NoteInfo } from "@/types/notes"
import { formatDate } from "@/utils/date"

interface Props {
  note: NoteInfo
  onClick?: (noteId: string) => void
}

const NoteCard = ({
  note,
  onClick,
}: Props) => {
  return (
    <article
      onClick={() => onClick?.(note.id)}
      className="flex flex-col items-start text-start gap-4 rounded-2xl bg-[#0D0D0D] hover:bg-zinc-900/40 cursor-pointer transition-colors p-5"
    >
      {/* Content */}
      <div className="flex flex-col gap-2 min-w-0">
        <h3 className="line-clamp-2 text-sm font-medium tracking-tight text-zinc-100">
          {note.title || "Nota sin título"}
        </h3>

        <p className="text-xs text-zinc-500">
          Actualizada {formatDate(note.updated_at)}
        </p>
      </div>

      {
        Array.isArray(note.tags) && note.tags.length > 0 && (
          <div className="flex min-h-6 flex-wrap gap-1.5">
            {note.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-white/3 px-2 py-1 text-[10px] text-zinc-400"
              >
                {tag}
              </span>
            ))}

            {note.tags.length > 3 && (
              <span className="px-1 py-1 text-[10px] text-zinc-500">
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )
      }
    </article>
  )
}

export default NoteCard

