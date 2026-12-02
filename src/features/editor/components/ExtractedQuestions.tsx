import { Button } from "@/components/ui/button"
import { cn } from "cn";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";

const questions = [
  {
    id: 1,
    title: "¿Qué es la inteligencia artificial?",
    text: "La inteligencia artificial es una rama de la informática que busca desarrollar sistemas capaces de realizar tareas que normalmente requieren inteligencia humana, como aprender, razonar y resolver problemas."
  },
  {
    id: 2,
    title: "¿Cómo influye la tecnología en la educación?",
    text: "La tecnología ha transformado la educación al permitir nuevas formas de aprendizaje, facilitar el acceso a la información y ofrecer herramientas interactivas que enriquecen la experiencia de los estudiantes."
  },
  {
    id: 3,
    title: "¿Por qué es importante cuidar el medio ambiente?",
    text: "El cuidado del medio ambiente es fundamental para preservar los recursos naturales, proteger la biodiversidad y garantizar condiciones de vida saludables para las generaciones presentes y futuras."
  },
  {
    id: 4,
    title: "¿Cuáles son los beneficios de la lectura?",
    text: "La lectura estimula la imaginación, mejora la comprensión, amplía el vocabulario y permite adquirir nuevos conocimientos. También contribuye al desarrollo del pensamiento crítico."
  },
  {
    id: 5,
    title: "¿Cómo funciona el aprendizaje automático?",
    text: "El aprendizaje automático permite a los sistemas identificar patrones en los datos y mejorar sus resultados mediante la experiencia, sin necesidad de programar cada comportamiento de forma explícita."
  },
  {
    id: 6,
    title: "¿Qué importancia tiene la actividad física?",
    text: "La actividad física regular ayuda a mantener una buena salud cardiovascular, fortalece los músculos y huesos, mejora el estado de ánimo y contribuye a prevenir diversas enfermedades."
  }
];

const ExtractedQuestions = () => {
  const [openQuestions, setOpenQuestions] = useState([])

  const toggleQuestion = (id) => {
    setOpenQuestions((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="px-3">
      <header className="flex justify-between mb-4">
        <h2 className="font-medium text-zinc-900 text-sm">Preguntas</h2>

        <Button size="icon" className="rounded-xl cursor-pointer">
          <FiPlus />
        </Button>
      </header>

      <ul className="flex flex-col gap-3 p-2">
        {questions.map((question) => {
          const isOpen = openQuestions.includes(question.id)

          return (
            <li key={question.id}>
              <button
                type="button"
                onClick={() => toggleQuestion(question.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 text-left text-sm cursor-pointer"
              >
                <span className="text-zinc-700">{question.title}</span>

                <IoIosArrowDown
                  size={16}
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              {isOpen && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {question.text}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default ExtractedQuestions
