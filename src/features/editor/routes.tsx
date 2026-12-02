import { lazy } from "react";
import { type RouteObject } from "react-router"
import EditorLayout from "./components/layout/EditorLayout.tsx";

const Editor = lazy(() => import("./pages/Editor.tsx"));



export const editorRoutes: RouteObject[] = [
  {
    element: <EditorLayout />,
    children: [
      { index: true, element: <Editor /> },
      { path: ":id", element: <Editor /> },
    ],
  },
];
