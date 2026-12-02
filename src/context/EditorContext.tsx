import React, { Dispatch, SetStateAction, useContext, useState } from "react";
import { Editor } from "@tiptap/react";

interface EditorContextProps {
  editor: Editor | null
  setEditor: Dispatch<SetStateAction<Editor | null>>
}

export const EditorContext = React.createContext<EditorContextProps | undefined>(undefined);

interface ChildrenProviderProp {
  children: React.ReactNode;
}

export const EditorProvider: React.FC<ChildrenProviderProp> = ({ children }) => {

  const [editor, setEditor] = useState<Editor | null>(null)

  return (
    <EditorContext.Provider
      value={{
        editor,
        setEditor
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext)
  if (!context) throw new Error("useEditor debe usarse dentro de AuthProvider")
  return context
}
