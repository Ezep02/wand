import { useChatbot } from "@/context/ChatbotContext";
import { useForm, useWatch } from "react-hook-form";
import { invoke } from "@tauri-apps/api/core";
import { SearchResult } from "@/types/messages";
import { IoMdSend } from "react-icons/io";
import { Button } from "@/components/ui/button";

type ChatForm = { message: string };

const ChatInput = () => {
  const { setMessages, sending, setSending } = useChatbot()

  const { register, handleSubmit, reset, control } = useForm<ChatForm>({
    defaultValues: { message: "" },
  });

  const message = useWatch({ control, name: "message" });

  const onSubmit = async ({ message }: ChatForm) => {
    const text = message.trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    reset();

    setSending(true);
    try {

      const reply = await invoke<SearchResult[]>("search_notes", { query: message });
      if (reply) {
        let text = `${reply.length > 0 ? "¡Encontré algunas notas que podrían interesarte! 😊" : "¡No encontramos notas que coincidan esta vez! ¿Probamos con otra descripción?"}`
        setMessages((prev) => [...prev, { role: "bot", text: text, results: reply }]);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex items-center gap-2 rounded-2xl border border-gray-300/10 px-2 py-3"
    >
      <div
        className="grid flex-1 text-sm after:invisible after:whitespace-pre-wrap after:wrap-break-word after:px-3 after:py-2.5 after:content-[attr(data-value)_'_'] after:[grid-area:1/1]"
        data-value={message}
      >
        <textarea
          {...register("message")}
          rows={1}
          placeholder="¿Qué necesitás encontrar?"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          autoFocus
          className="resize-none overflow-hidden bg-transparent px-3 py-2.5 text-gray-50 outline-none [grid-area:1/1]"
        />
      </div>

      <Button
        type="submit"
        aria-label="Enviar mensaje"
        size="lg"
        className="cursor-pointer rounded-lg"
        disabled={!message.trim() || sending}
      >
        <IoMdSend size={20} />
      </Button>
    </form>
  )
}

export default ChatInput
