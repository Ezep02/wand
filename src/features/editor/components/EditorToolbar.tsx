import { useEditorState, type Editor } from "@tiptap/react";
import ToolButton from "./common/ToolButton";
import { IoIosList } from "react-icons/io";
import { GoListOrdered } from "react-icons/go";
import { MdFormatQuote } from "react-icons/md";
import { FaCode } from "react-icons/fa6";
import { GrUndo, GrRedo } from "react-icons/gr";

const ALIGNS = [
  { value: "left", label: "Izquierda" },
  { value: "center", label: "Centro" },
  { value: "right", label: "Derecha" },
  { value: "justify", label: "Justificado" },
];
const LANGUAGES = [
  "plaintext", "typescript", "javascript", "go", "rust",
  "python", "bash", "json", "sql", "css", "xml",
];

const field = "h-8 rounded-md border bg-transparent px-2 text-sm outline-none";

const Group = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex shrink-0 flex-col gap-1">
    <span className="px-1 text-sm text-muted-foreground">{label}</span>
    <div className="flex items-center gap-1">{children}</div>
  </div>
);

const EditorToolbar = ({ editor }: { editor: Editor }) => {
  const s = useEditorState({
    editor,
    selector: ({ editor }) => {
      const ts = editor.getAttributes("textStyle");
      return {
        bold: editor.isActive("bold"),
        italic: editor.isActive("italic"),
        underline: editor.isActive("underline"),
        strike: editor.isActive("strike"),
        bullet: editor.isActive("bulletList"),
        ordered: editor.isActive("orderedList"),
        h1: editor.isActive("heading", { level: 1 }),
        h2: editor.isActive("heading", { level: 2 }),
        quote: editor.isActive("blockquote"),
        code: editor.isActive("code"),
        codeBlock: editor.isActive("codeBlock"),
        language: (editor.getAttributes("codeBlock").language as string) ?? "plaintext",
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
        fontSize: ts.fontSize ? parseInt(ts.fontSize, 10) : 16,
        align: ALIGNS.find((a) => editor.isActive({ textAlign: a.value }))?.value ?? "left",
      };
    },
  });

  const chain = () => editor.chain().focus();

  return (
    <div className="mb-4 flex items-end gap-x-5 gap-y-3 rounded-3xl py-3">

      <Group label="Estilo">
        <ToolButton title="Negrita (Ctrl+B)" active={s.bold} onClick={() => chain().toggleBold().run()}>B</ToolButton>
        <ToolButton title="Cursiva (Ctrl+I)" active={s.italic} className="italic" onClick={() => chain().toggleItalic().run()}>I</ToolButton>
        <ToolButton title="Subrayado (Ctrl+U)" active={s.underline} className="underline" onClick={() => chain().toggleUnderline().run()}>U</ToolButton>
        <ToolButton title="Tachado" active={s.strike} className="line-through" onClick={() => chain().toggleStrike().run()}>S</ToolButton>
      </Group>

      <Group label="List">
        <ToolButton title="Lista" active={s.bullet} onClick={() => chain().toggleBulletList().run()} icon={<IoIosList size={16} />} />
        <ToolButton title="Lista numerada" active={s.ordered} onClick={() => chain().toggleOrderedList().run()} icon={<GoListOrdered size={16} />} />
      </Group>

      <Group label="Bloques">
        <ToolButton title="Título 1" active={s.h1} onClick={() => chain().toggleHeading({ level: 1 }).run()}>H1</ToolButton>
        <ToolButton title="Título 2" active={s.h2} onClick={() => chain().toggleHeading({ level: 2 }).run()}>H2</ToolButton>
        <ToolButton title="Cita" active={s.quote} onClick={() => chain().toggleBlockquote().run()} icon={<MdFormatQuote size={16} />} />
      </Group>

      <Group label="Insertar">
        <ToolButton title="Código inline" active={s.code} onClick={() => chain().toggleCode().run()} icon={<FaCode size={16} />} />
        <ToolButton title="Bloque de código" active={s.codeBlock} onClick={() => chain().toggleCodeBlock().run()}>{"{ }"}</ToolButton>
        {s.codeBlock && (
          <select
            className={field}
            value={s.language}
            onChange={(e) =>
              chain().updateAttributes("codeBlock", { language: e.target.value }).run()
            }
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        )}
      </Group>

      <Group label="Alineacion">
        <select
          className="appearance-none bg-zinc-100 border-none outline-none rounded-xl px-3 py-1.5 text-sm cursor-pointer"
          value={s.align}
          onChange={(e) => chain().setTextAlign(e.target.value).run()}
        >
          {ALIGNS.map((a) => (
            <option className="text-sm" key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>
      </Group>

      <Group label="Historial">
        <ToolButton title="Deshacer (Ctrl+Z)" disabled={!s.canUndo} onClick={() => chain().undo().run()} icon={<GrUndo size={16} />} />
        <ToolButton title="Rehacer (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => chain().redo().run()} icon={<GrRedo size={16} />} />
      </Group>
    </div>
  );
};

export default EditorToolbar;
