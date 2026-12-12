import { GlobalProvider } from "@/context/GlobalContext";
import { EditorProvider } from "../context/EditorContext";
import { ChatbotProvider } from "@/context/ChatbotContext";

// Aca van todos los providers golables necesarios para la app
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GlobalProvider>
      <ChatbotProvider>
        <EditorProvider>
          {children}
        </EditorProvider>
      </ChatbotProvider>
    </GlobalProvider>
  );
}
