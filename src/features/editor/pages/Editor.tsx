import { useParams, useSearchParams } from "react-router";
import { useNoteEditor } from "../hooks/useNoteEditor";
import ProjectTreebar from "../components/ProjectTreebar";
import useNote from "../hooks/useNote";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import useProjectNotes from "../hooks/useProjectNotes";

const Editor = () => {
  const { note_id } = useParams<{ note_id: string }>();
  const [searchParams] = useSearchParams();

  const project = searchParams.get("project") ?? "";

  const { noteInfo, noteLoading, onUpdateNote } = useNote({
    noteId: note_id ?? "",
    project: project,
  });

  const { projectNotes, projectNotesAreLoading } = useProjectNotes({
    project: project
  })

  const editor = useNoteEditor();
  if (!editor) return null;

  return (
    <div className="flex min-h-screen">

      <ProjectTreebar notes={projectNotes} />

      <div className="flex-1 min-w-0 p-10 flex flex-col gap-10">
        <header className="flex flex-col gap-2">
          <input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              if (!project) return;
              onUpdateNote(note_id, {
                title: e.target.value
              });
            }}

            autoFocus
            className="text-4xl outline-none font-semibold text-gray-200 placeholder-zinc-700"
            placeholder="Titulo de la nota.."
            defaultValue={""}
          />

          <div className="flex gap-3 text-zinc-700">
            <span className="text-sm">
              {noteInfo?.created_at
                ? `Creado hace ${formatDistanceToNow(new Date(noteInfo.created_at * 1000), {
                  locale: es,
                })}`
                : "-"}
            </span>
            *
            <span className="text-sm">
              {noteInfo?.updated_at
                ? `Última actualización hace ${formatDistanceToNow(new Date(noteInfo.updated_at * 1000), {
                  locale: es,
                })}`
                : "-"}
            </span>
          </div>
        </header>

      </div>
    </div>
  );
};

export default Editor;
