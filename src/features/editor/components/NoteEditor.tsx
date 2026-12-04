import { Editor, EditorContent } from "@tiptap/react"

const NoteEditor = ({ editor }: { editor: Editor }) => {

  if (!editor) return null;

  return (
    <EditorContent
      className="flex-1 w-5xl bg-[#0D0D0D] rounded-4xl p-4 md:p-10 min-h-[80vh] font-medium"
      editor={editor}
    />
  )
}

export default NoteEditor
