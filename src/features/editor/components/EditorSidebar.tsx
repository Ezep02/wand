import { useState } from "react"
import { IoIosArrowDown, IoIosArrowBack } from "react-icons/io"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button";

import { FaBarsStaggered } from "react-icons/fa6";


type NoteItem = { id: string; title: string }
type Folder = { id: string; title: string; notes: NoteItem[] }

const project = {
  name: "Sistemas operativos",
  folders: [
    {
      id: "f1",
      title: "Capítulo 1: El despertar",
      notes: [
        { id: "n1", title: "Parte 1: Androides" },
        { id: "n2", title: "Parte 2: Ovejas eléctricas" },
        { id: "n3", title: "Parte 3: El encuentro" },
      ],
    },
    {
      id: "f2",
      title: "Capítulo 2: Renacer",
      notes: [
        { id: "n4", title: "Parte 1: La llegada" },
        { id: "n5", title: "Parte 2: Amistad" },
        { id: "n6", title: "Parte 3: Codicia" },
      ],
    },
  ] satisfies Folder[],
}

const EditorSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [openFolders, setOpenFolders] = useState<string[]>(["f1"])
  const [activeNote, setActiveNote] = useState("n3")

  const toggleFolder = (id: string) =>
    setOpenFolders((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 overflow-hidden bg-[#FFFCF5] transition-[width] duration-200",
        isSidebarOpen ? "w-72" : "w-20"
      )}
    >
      {isSidebarOpen && (
        <nav className="flex w-60 shrink-0 flex-col gap-4 py-6 pl-6 pr-2">
          {project?.name && (
            <h2 className="truncate text-lg font-semibold text-zinc-800">
              {project.name}
            </h2>
          )}

          <ul className="flex flex-col gap-3">
            {project.folders.map((folder) => {
              const isOpen = openFolders.includes(folder.id)

              return (
                <li key={folder.id}>
                  <button
                    type="button"
                    onClick={() => toggleFolder(folder.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center gap-2 text-left text-sm font-medium"
                  >
                    <IoIosArrowDown
                      size={16}
                      className={cn(
                        "text-muted-foreground transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                    <span className="flex-1">{folder.title}</span>
                  </button>

                  {isOpen && (
                    <ul className="flex flex-col gap-3 whitespace-nowrap p-2">
                      {folder.notes.map((note) => (
                        <li key={note.id}>
                          <button
                            type="button"
                            onClick={() => setActiveNote(note.id)}
                            className={cn(
                              "flex w-full cursor-pointer items-center gap-2 text-left text-sm",
                              activeNote === note.id
                                ? "text-indigo-600"
                                : "text-foreground/80 hover:text-foreground"
                            )}
                          >
                            <span className="h-px w-2 bg-current" />
                            {note.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      <div
        className={cn(
          "flex justify-center pt-5",
          isSidebarOpen ? "w-12 shrink-0" : "w-full"
        )}
      >
        <Button
          size="icon"
          className="cursor-pointer rounded-md"
          variant="secondary"
          aria-label={isSidebarOpen ? "Plegar barra lateral" : "Desplegar barra lateral"}
          onClick={() => setIsSidebarOpen((prev) => !prev)}
        >
          {isSidebarOpen ? <IoIosArrowBack className="text-xl" /> : <FaBarsStaggered className="text-xl" />}
        </Button>
      </div>
    </aside>
  )
}

export default EditorSidebar
