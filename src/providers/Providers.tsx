import { GlobalProvider } from "@/context/GlobalContext";
import { EditorProvider } from "../context/EditorContext";
import { DashboardProvider } from "@/context/DashboardContext";

// Aca van todos los providers golables necesarios para la app
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GlobalProvider>
      <DashboardProvider>
        <EditorProvider>
          {children}
        </EditorProvider>
      </DashboardProvider>
    </GlobalProvider>
  );
}
