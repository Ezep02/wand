import { lazy } from "react";
import { type RouteObject } from "react-router"

const Project = lazy(() => import("./pages/Project.tsx"));

export const projectRoutes: RouteObject[] = [
  { path: ":id", element: <Project /> },

  // TODO: 
  // Aqui agregar el acceso a las nota mediante su id
  // Ademas crear un custom sidebar para ello
];
