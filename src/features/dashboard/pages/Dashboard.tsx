import { Button } from "@/components/ui/button"
import { GoPlus } from "react-icons/go"
import CreateProjectDialog from "../components/CreateProjectDialog"
import Chat from "../components/Chat"
import useChat from "../hooks/useChat"

const Dashboard = () => {

  const { onSendMsg } = useChat()

  return (
    <section className="flex min-h-screen items-center justify-center px-4">
      <div className="flex flex-col items-center gap-6">

        <h1 className="text-zinc-100 text-3xl sm:text-4xl font-semibold tracking-tight">
          ¿Qué vamos a crear hoy?
        </h1>

        <div className="flex flex-wrap justify-center gap-3">
          <CreateProjectDialog />

          <Button
            className="rounded-full cursor-pointer"
            size="lg"
          >
            <GoPlus />
            Nueva nota
          </Button>
        </div>
      </div>

      <Chat onSend={(text) => onSendMsg(text)} />
    </section>
  )
}

export default Dashboard

