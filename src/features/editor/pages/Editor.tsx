import { useParams } from "react-router";
import EditorToolbar from "../components/EditorToolbar";
import NoteEditor from "../components/NoteEditor";
import { useNoteEditor } from "../hooks/useNoteEditor";
import Breadcrumbs from "../components/EditorBreadcrumbs";
import ExtractedQuestions from "../components/ExtractedQuestions";

const Editor = () => {
  const { id } = useParams<{ id: string }>();

  const editor = useNoteEditor();

  // const { noteInfo, noteLoading } = useNote({
  //   fileName: fileName ?? "",
  // });

  if (!editor) return null;

  return (
    <div className="flex flex-col p-6 gap-3">

      <Breadcrumbs
        items={[
          { label: "Biblioteca", to: "/explorer" },
          { label: "Sistemas Operativos" },
        ]}
      />

      <section className="flex flex-col">
        <EditorToolbar editor={editor} />

        <div className="grid grid-cols-3">
          <div className="col-span-2 flex flex-col grow">
            {/* <TitleBar title={"Sistemas Operativos"} /> */}
            <NoteEditor editor={editor} />
          </div>

          <ExtractedQuestions />
        </div>


      </section>
    </div>
  );
};

export default Editor;
