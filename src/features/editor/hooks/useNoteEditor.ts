import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Extension } from "@tiptap/core";
import { common, createLowlight } from "lowlight";
import { CodeBlockLowlight } from "@tiptap/extension-code-block-lowlight";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";

export const lowlight = createLowlight(common);

const TabHandler = Extension.create({
  name: "tabHandler",
  addKeyboardShortcuts() {
    return {
      Tab: ({ editor }) => {
        if (editor.isActive("listItem")) {
          return editor.commands.sinkListItem("listItem") || true;
        }
        return editor.commands.insertContent("  ");
      },
      "Shift-Tab": ({ editor }) => {
        if (editor.isActive("listItem")) {
          return editor.commands.liftListItem("listItem") || true;
        }
        return true;
      },
    };
  },
});

const extensions = [
  StarterKit.configure({ codeBlock: false }),
  CodeBlockLowlight.configure({ lowlight, defaultLanguage: "plaintext" }),
  Placeholder.configure({ placeholder: "¿Qué estás pensando hoy? ✨" }),
  TextStyleKit,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Superscript,
  Subscript,
  TabHandler,
];

export function useNoteEditor(content = "") {
  return useEditor({
    extensions,
    content,
    editorProps: {
      attributes: {
        class:
          "prose prose-zinc max-w-none min-h-[60vh] focus:outline-none prose-pre:bg-zinc-900 prose-pre:p-4 prose-code:before:content-none prose-code:after:content-none",
      },
    },
  });
}
