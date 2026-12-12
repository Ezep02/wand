import { useChatbot } from "@/context/ChatbotContext"
import { SearchResult } from "@/types/messages"
import { createSearchParams, useNavigate } from "react-router"

const ChatMessages = () => {
  const { messages, sending } = useChatbot()
  const navigate = useNavigate()

  const handleRedirect = (reply: SearchResult) => {
    navigate({
      pathname: `/editor/${reply.note_id}`,
      search: reply?.project_id ? `?${createSearchParams({ project: reply.project_id, name: "" })}` : "",
    })
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-1 pb-2 pt-10">
      <div className="mt-auto" />

      {messages.map((msg, i) => (
        <div
          key={i}
          className={`w-fit max-w-[85%] shrink-0 rounded-2xl px-3 py-2 text-sm text-zinc-100 ${msg.role === "user" ? "ml-auto bg-zinc-800" : ""}`}
        >
          <p className="whitespace-pre-wrap">{msg.text}</p>

          {msg.results && (
            <ul className="ml-2 mt-1">
              {msg.results.map((r) => (
                <li
                  key={r.note_id}
                  className="relative pl-6 before:absolute before:left-0 before:top-0 before:h-1/2 before:w-4 before:rounded-bl-xl before:border-b before:border-l before:border-zinc-700 after:absolute after:inset-y-0 after:left-0 after:border-l after:border-zinc-700 last:after:hidden"
                >
                  <button
                    type="button"
                    onClick={() => handleRedirect(r)}
                    className="cursor-pointer rounded-md px-2 py-1.5 text-left hover:bg-zinc-800"
                  >
                    {r.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {sending && (
        <p
          role="status"
          className="w-fit shrink-0 animate-shimmer bg-[linear-gradient(90deg,#71717a_40%,#f4f4f5_50%,#71717a_60%)] bg-size-[200%_100%] bg-clip-text text-xs text-transparent motion-reduce:animate-none"
        >
          Pensando...
        </p>
      )}
    </div>)
}

export default ChatMessages
