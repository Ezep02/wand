import { Editor, EditorContent } from "@tiptap/react"

const NoteEditor = ({ editor }: { editor: Editor }) => {

  if (!editor) return null;

  return (
    <EditorContent className="bg-[#FAF8F3] rounded-4xl p-5 min-h-[80vh] min-w-xl" editor={editor} />
  )
}

export default NoteEditor
