import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { FaBahai } from "react-icons/fa";
import { IoMdSend } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { useForm, useWatch } from "react-hook-form";

type ChatForm = { message: string };
type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
};

type FloatingChatProps = {
  title?: string;
  placeholder?: string;
  onSend?: (text: string) => Promise<string | void> | string | void;
};

const Chat = ({
  title = "Chat",
  placeholder = "Escribí un mensaje...",
  onSend,
}: FloatingChatProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Foco en el input al abrir
  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // Scroll al ultimo mensaje
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  // Cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const { register, handleSubmit, reset, setFocus, control } = useForm<ChatForm>({
    defaultValues: { message: "" },
  });

  const message = useWatch({ control, name: "message" });

  // Foco en el textarea al abrir
  useEffect(() => {
    if (isOpen) setFocus("message");
  }, [isOpen, setFocus]);

  const onSubmit = ({ message }: ChatForm) => {
    const text = message.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text }]);
    reset();
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir chat"
        className="absolute cursor-pointer bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-white shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
      >
        <FaBahai size={20} />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={title}
      className="absolute bottom-4 right-4 z-50 flex h-120 max-h-[calc(100%-2rem)] w-full max-w-sm flex-col gap-3 overflow-hidden rounded-4xl bg-[#0D0D0D] p-5 shadow-xl"
    >
      <header className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar chat"
          className="cursor-pointer rounded-md p-1 text-zinc-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        >
          <IoClose size={20} />
        </button>
      </header>

      <div ref={listRef} className="min-h-0 flex-1 space-y-2 overflow-y-auto px-1">
        {messages.length === 0 ? (
          <p className="text-sm text-zinc-100">
            ¡Hola! 👋 Contanos qué estás buscando y te ayudamos a encontrar las notas que necesitás.
          </p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[80%] whitespace-pre-wrap wrap-break-word rounded-lg px-3 py-2 text-sm ${m.role === "user" ? "ml-auto rounded-xl bg-[#111111] text-white" : "mr-auto bg-zinc-100 text-zinc-900"
                }`}
            >
              {m.text}
            </div>
          ))
        )}
        {sending && <p className="text-xs text-zinc-400">Escribiendo...</p>}
      </div>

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
            placeholder={placeholder}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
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
    </section>
  );
}

export default Chat
