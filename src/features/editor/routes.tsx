import { lazy } from "react";
import { type RouteObject } from "react-router"

const Editor = lazy(() => import("./pages/Editor.tsx"));

export const editorRoutes: RouteObject[] = [
  { path: ":note_id", element: <Editor /> },
]
