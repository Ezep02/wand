import { GlobalProvider } from "@/context/GlobalContext";
import { EditorProvider } from "../context/EditorContext";

// Aca van todos los providers golables necesarios para la app
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GlobalProvider>
      <EditorProvider>
        {children}
      </EditorProvider>
    </GlobalProvider>
  );
}
