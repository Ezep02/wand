import { useEffect } from "react";
import type { Editor } from "@tiptap/core";
import { debounce } from "@/lib/debounce";
import { invoke } from "@tauri-apps/api/core";

interface Props {
  editor: Editor | null;
  noteId: string;
  project: string;
}

const useNoteWriter = ({ editor, noteId, project }: Props) => {

  useEffect(() => {
    if (!editor) return;

    const update = debounce(async () => {
      try {
        let res = await invoke("save_note", {
          id: noteId,
          project: project,
          content: editor.getMarkdown(),
        })

        if (res) {
          console.info("guardado exitoso")
        }

      } catch (error) {
        console.error("save error", error)
      }
    }, 800)

    editor.on("update", update);

  }, [editor, noteId, project]);

  return {};
};

export default useNoteWriter;
