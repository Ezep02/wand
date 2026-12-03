import Checkbox from "@/components/common/Checkbox"
import SidebarLayout from "@/components/layout/SidebarLayout"
import { useState } from "react"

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
  const [expandedQuestions, setExpandedQuestions] = useState<string[]>([])
  const [selectedNotes, setSelectedNotes] = useState<string[]>([])

  const toggleQuestion = (id: string): void => {
    setExpandedQuestions(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const toggleNote = (id: string): void => {
    setSelectedNotes(prev =>
      prev.includes(id)
        ? prev.filter(noteId => noteId !== id)
        : [...prev, id]
    )
  }

  return (
    <SidebarLayout
      title="Preguntas"
      searchPlaceholder="Buscar en tus preguntas"
    >
      <ul className="flex flex-col gap-1.5">
        {extracted_questions.map(q => {
          const isOpen = expandedQuestions.includes(q.id)

          return (
            <li
              key={q.id}
              className="flex cursor-pointer flex-col rounded-2xl bg-[#0D0D0D] px-4 py-3 text-sm hover:bg-zinc-900/40"
              onClick={() => toggleQuestion(q.id)}
            >
              <div className="flex items-center gap-2">
                <div onClick={e => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedNotes.includes(q.id)}
                    onChange={() => toggleNote(q.id)}
                  />
                </div>

                <span className="flex-1 font-medium text-zinc-50">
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
    </SidebarLayout>
  )
}

export default NotesSidebar

