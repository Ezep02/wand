import Checkbox from "@/components/common/Checkbox"
import SearchInput from "@/components/common/SearchInput"
import { cn } from "cn"
import { useState } from "react"
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"

type ExtractedQuestion = {
  id: string
  title: string
  text: string
  created_at: string
}

const extracted_questions: ExtractedQuestion[] = [
  {
    id: "1",
    title: "What is Artificial Intelligence?",
    text: "Explain the concept of artificial intelligence and mention three real-world applications.",
    created_at: "2026-12-01T10:30:00Z"
  },
  {
    id: "2",
    title: "Machine Learning Basics",
    text: "What is the difference between supervised and unsupervised learning?",
    created_at: "2026-12-01T11:15:00Z"
  },
  {
    id: "3",
    title: "Database Fundamentals",
    text: "Explain the difference between SQL and NoSQL databases.",
    created_at: "2026-12-02T09:00:00Z"
  },
  {
    id: "4",
    title: "Cloud Computing",
    text: "What are the main benefits of using cloud computing services?",
    created_at: "2026-12-02T12:45:00Z"
  },
  {
    id: "5",
    title: "Software Testing",
    text: "What is the difference between unit testing and integration testing?",
    created_at: "2026-12-02T14:20:00Z"
  }
]

const NotesSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false)
  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([])
  const [selectedNotes, setSelectedNotes] = useState<string[]>([])

  const toggleQuestion = (index: number): void => {
    setExpandedQuestions((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    )
  }

  const toggleNote = (id: string): void => {
    setSelectedNotes((prev) =>
      prev.includes(id)
        ? prev.filter((noteId) => noteId !== id)
        : [...prev, id]
    )
  }
  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col overflow-hidden transition-[width] duration-200",
        isSidebarOpen ? "w-md border-r border-gray-200/4" : "w-12"
      )}
    >
      <div className="flex w-full shrink-0 justify-end pt-5">
        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          aria-label={isSidebarOpen ? "Plegar barra lateral" : "Desplegar barra lateral"}
          className="flex w-12 cursor-pointer justify-center text-zinc-400 hover:text-zinc-700"
        >
          {isSidebarOpen ? <IoIosArrowBack size={20} /> : <IoIosArrowForward size={20} />}
        </button>
      </div>

      <nav
        aria-hidden={!isSidebarOpen}
        inert={!isSidebarOpen}
        className={cn(
          "flex min-h-0 w-md flex-1 shrink-0 flex-col gap-4 px-6 py-4 transition-opacity duration-200",
          isSidebarOpen ? "opacity-100" : "opacity-0"
        )}
      >
        <SearchInput placeholder="Buscar en tus preguntas" />

        <div className="flex flex-col gap-4">

          <div>
            <h2 className="text-gray-50 text-sm">Preguntas</h2>
          </div>

          <ul className="flex flex-col gap-1.5">
            {extracted_questions.map((q, i) => {
              const isOpen = expandedQuestions.includes(i)

              return (
                <li
                  key={q.id}
                  className="flex flex-col rounded-2xl bg-[#0D0D0D]  hover:bg-zinc-900/40 px-4 py-3 text-sm cursor-pointer"
                  onClick={() => toggleQuestion(i)}
                >
                  <div className="flex items-center gap-2">
                    <div onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedNotes.includes(q.id)}
                        onChange={() => toggleNote(q.id)}
                      />
                    </div>

                    <span className="font-medium text-zinc-50 flex-1">
                      {q.title}
                    </span>
                  </div>

                  {isOpen && (
                    <p className="mt-2 text-zinc-600">
                      {q.text}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </aside>
  )
}

export default NotesSidebar
