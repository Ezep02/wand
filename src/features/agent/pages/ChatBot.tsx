import { useChatbot } from "@/context/ChatbotContext"
import ChatInput from "../components/ChatInput"
import ChatMessages from "../components/ChatMessages"
import ChatWelcomeMessage from "../components/ChatWelcomeMessage"

const ChatBot = () => {
  const { messages } = useChatbot()

  return (
    <div className="flex h-full min-h-0 flex-col p-4">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <ChatWelcomeMessage />
        ) : (
          <div className="mx-auto w-full max-w-3xl">
            <ChatMessages />
          </div>
        )}
      </div>

      <div className="mx-auto w-full max-w-3xl pt-3">
        <ChatInput />
      </div>
    </div>
  )
}

export default ChatBot
