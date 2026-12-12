import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { useNoteEditor } from "../hooks/useNoteEditor";
import useNoteWriter from "../hooks/useNoteWriter";
import NoteEditor from "./NoteEditor";
import EditorToolbar from "./EditorToolbar";
import { NoteInfo } from "@/types/notes";
import Breadcrumbs from "@/components/common/Breadcrumbs";

type Props = {
  id: string;
  project: string;
  projectName: string;
  content: string;
  noteInfo: NoteInfo;
  onUpdateNote: (id: string, patch: { title?: string }) => void;
};

const NoteView = ({ id, project, projectName, content, noteInfo, onUpdateNote }: Props) => {
  const editor = useNoteEditor({ content });

  useNoteWriter({ editor, project, noteId: id });

  if (!editor) return null;

  return (
    <div className="flex-1 min-w-0 py-10 px-5 flex flex-col gap-10">

      <Breadcrumbs items={
        [
          {
            label: projectName,
            to: `/project/${project}`
          },
          {
            label: "Actual"
          }
        ]
      } />

      <header className="shrink-0 flex flex-col gap-2">
        <input
          onChange={(e) => {
            if (!project) return;
            onUpdateNote(id, { title: e.target.value });
          }}
          autoFocus
          className="text-4xl outline-none text-wrap font-bold text-gray-300 placeholder-zinc-700"
          placeholder="Titulo de la nota.."
          defaultValue={noteInfo.title ?? ""}
        />

        <div className="flex gap-3 text-zinc-700">
          <span className="text-sm">
            {noteInfo.created_at
              ? `Creado hace ${formatDistanceToNow(new Date(noteInfo.created_at * 1000), { locale: es })}`
              : "-"}
          </span>
          *
          <span className="text-sm">
            {noteInfo.updated_at
              ? `Última actualización hace ${formatDistanceToNow(new Date(noteInfo.updated_at * 1000), { locale: es })}`
              : "-"}
          </span>
        </div>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div
          className="group flex items-start gap-2 w-fit max-w-full"
          onClick={() => editor.chain().focus().run()}
        >
          <NoteEditor editor={editor} />

          <div
            onMouseDown={(e) => e.preventDefault()}
            className="
              sticky top-0 shrink-0
              opacity-100 pointer-events-none -translate-x-2 transition-all
              group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-x-0
            "
          >
            <EditorToolbar editor={editor} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteView;
