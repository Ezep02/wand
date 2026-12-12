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
import { Markdown } from "@tiptap/markdown";
import { useEffect } from "react";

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

const proseColors = [
  "[--tw-prose-body:var(--color-zinc-400)]",
  "[--tw-prose-headings:var(--color-zinc-300)]",
  "[--tw-prose-lead:var(--color-zinc-500)]",
  "[--tw-prose-links:var(--color-zinc-300)]",
  "[--tw-prose-bold:var(--color-zinc-300)]",
  "[--tw-prose-counters:var(--color-zinc-600)]",
  "[--tw-prose-bullets:var(--color-zinc-700)]",
  "[--tw-prose-hr:var(--color-zinc-800)]",
  "[--tw-prose-quotes:var(--color-zinc-400)]",
  "[--tw-prose-quote-borders:var(--color-zinc-800)]",
  "[--tw-prose-code:var(--color-zinc-300)]",
  "[--tw-prose-pre-code:var(--color-zinc-400)]",
  "[--tw-prose-pre-bg:var(--color-zinc-900)]",
].join(" ");

const extensions = [
  StarterKit.configure({ codeBlock: false }),
  CodeBlockLowlight.configure({ lowlight, defaultLanguage: "plaintext" }),
  Placeholder.configure({ placeholder: "¿Qué estás pensando hoy? ✨" }),
  TextStyleKit.configure({ color: false, backgroundColor: false }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Superscript,
  Subscript,
  TabHandler,
  Markdown,
];

export function useNoteEditor({ content }: { content?: string }) {
  const editor = useEditor({
    extensions,
    editorProps: {
      attributes: {
        class: `prose ${proseColors} max-w-none min-h-[60vh] focus:outline-none prose-pre:p-4 prose-code:before:content-none prose-code:after:content-none`,
      },
    },
  });

  useEffect(() => {
    if (!editor || content === undefined) return;
    editor.commands.setContent(content, {
      contentType: "markdown",
      emitUpdate: false,
    });
  }, [editor, content]);

  return editor;
}
