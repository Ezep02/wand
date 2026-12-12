import { HiSparkles } from "react-icons/hi2"


const ChatWelcomeMessage = () => {
  return (
    <div className="h-full flex items-center gap-4 justify-center text-center">
      <HiSparkles size={40} className="mb-4 text-blue-300" />
      <h1 className="text-zinc-100 text-3xl sm:text-4xl font-semibold tracking-tight">
        ¡Hola! ¿En qué podemos ayudarte hoy?
      </h1>
    </div>
  )
}

export default ChatWelcomeMessage
