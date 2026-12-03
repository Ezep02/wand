import { lazy } from "react"
import type { RouteObject } from "react-router"

const Project = lazy(() => import("./pages/Project.tsx"))

export const projectRoutes: RouteObject[] = [
  { path: ":id", element: <Project /> },
]
