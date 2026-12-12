import { Message } from "@/types/messages";
import React, { Dispatch, SetStateAction, useContext, useState } from "react";

interface DashboardContextProps {
  messages: Message[]
  setMessages: Dispatch<SetStateAction<Message[] | []>>
}

export const DashboardContext = React.createContext<DashboardContextProps | undefined>(undefined);

interface ChildrenProviderProp {
  children: React.ReactNode;
}

export const DashboardProvider: React.FC<ChildrenProviderProp> = ({ children }) => {

  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <DashboardContext.Provider
      value={{
        messages,
        setMessages
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (!context) throw new Error("useDashboard debe usarse dentro de AuthProvider")
  return context
}
