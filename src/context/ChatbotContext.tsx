import { ChatReply } from "@/types/messages";
import React, { Dispatch, SetStateAction, useContext, useState } from "react";

interface ChatbotContextProps {
  messages: ChatReply[]
  setMessages: Dispatch<SetStateAction<ChatReply[] | []>>
  sending: boolean
  setSending: Dispatch<SetStateAction<boolean>>
}

export const ChatbotContext = React.createContext<ChatbotContextProps | undefined>(undefined);

interface ChildrenProviderProp {
  children: React.ReactNode;
}

export const ChatbotProvider: React.FC<ChildrenProviderProp> = ({ children }) => {

  const [messages, setMessages] = useState<ChatReply[]>([]);
  const [sending, setSending] = useState(false);

  return (
    <ChatbotContext.Provider
      value={{
        messages,
        setMessages,
        sending,
        setSending
      }}
    >
      {children}
    </ChatbotContext.Provider>
  );
};

export const useChatbot = () => {
  const context = useContext(ChatbotContext)
  if (!context) throw new Error("useChatbot debe usarse dentro de AuthProvider")
  return context
}
