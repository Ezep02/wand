import { useParams, useSearchParams } from "react-router";
import ProjectTreebar from "../components/ProjectTreebar";
import useNote from "../hooks/useNote";
import useProjectNotes from "../hooks/useProjectNotes";
import NoteView from "../components/NoteView";
import { Skeleton } from "@/components/common/Skeleton";

const Editor = () => {
  const { note_id } = useParams<{ note_id: string }>();

  const [searchParams] = useSearchParams();
  const project = searchParams.get("project") ?? "";
  const projectName = searchParams.get("name") ?? ""
  const id = note_id ?? "";

  const { noteInfo, onUpdateNote, noteContent } = useNote({
    noteId: id,
    project,
  });

  const { projectNotes } = useProjectNotes({ project });
  const ready = noteContent !== null && noteInfo !== null;

  console.info("projectName ", projectName)
  return (
    <div className="flex h-screen overflow-hidden">
      <ProjectTreebar
        notes={projectNotes}
        projectName={projectName}
      />

      {ready ? (
        <NoteView
          key={id}
          id={id}
          project={project}
          projectName={projectName}
          content={noteContent}
          noteInfo={noteInfo}
          onUpdateNote={onUpdateNote}
        />
      ) : (
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="shrink-0 flex flex-col gap-3 px-10 pt-10 pb-10">
            <Skeleton className="bg-[#111111] h-10 w-2/3 max-w-xl" />
            <div className="flex gap-3">
              <Skeleton className="bg-[#111111] h-4 w-36" />
              <Skeleton className="bg-[#111111] h-4 w-48" />
            </div>
          </header>

          <div className="flex-1 min-h-0 overflow-hidden px-10 pb-10 flex flex-col gap-3">
            <Skeleton className="bg-[#111111] h-4 w-full max-w-2xl" />
            <Skeleton className="bg-[#111111] h-4 w-11/12 max-w-2xl" />
            <Skeleton className="bg-[#111111] h-4 w-10/12 max-w-2xl" />
            <Skeleton className="bg-[#111111] h-4 w-full max-w-2xl" />
            <Skeleton className="bg-[#111111] h-4 w-1/2 max-w-2xl" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Editor;
