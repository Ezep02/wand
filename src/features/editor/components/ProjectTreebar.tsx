import { useMemo, useState } from "react"
import SidebarLayout from "@/components/layout/SidebarLayout"
import { IoFolderOutline, } from "react-icons/io5"
import { NoteInfo } from "@/types/notes"


interface Props {
  notes: NoteInfo[]
  projectName?: string
}

const ProjectTreebar = ({ notes, projectName }: Props) => {
  const [search, setSearch] = useState("")

  const filteredFiles = useMemo(() => {
    return notes.filter(file =>
      file?.title?.toLowerCase().includes(search.toLowerCase().trim())
    )
  }, [search])


  return (
    <SidebarLayout
      title=""
      searchPlaceholder="Buscar archivos..."
      onSearch={setSearch}
      defaultOpen={true}
    >
      <div className="flex flex-col gap-3 text-sm">

        <div className="flex items-center gap-2 font-medium text-zinc-200">
          <IoFolderOutline size={17} className="text-zinc-400" />
          <span>{projectName ?? "Tu projecto"}</span>
        </div>

        <div className="ml-2 flex flex-col border-l border-zinc-800">
          {filteredFiles.length > 0 ? (
            filteredFiles.map(file => (
              <div
                key={file.id}
                className="relative flex cursor-pointer items-center gap-3 py-2 pl-4 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <span className="absolute left-0 top-1/2 w-3 border-t border-zinc-800" />

                <span>{file.title}</span>
              </div>
            ))
          ) : (
            <p className="py-3 pl-4 text-xs text-zinc-600">
              No se encontraron archivos.
            </p>
          )}
        </div>
      </div>
    </SidebarLayout>
  )
}

export default ProjectTreebar

