import { RouteObject } from "react-router";
import NotFound from "../pages/NotFound";
import MainLayout from "../layouts/MainLayout";
import { dashboardRoutes } from "../features/dashboard/routes";
import { explorerRoutes } from "@/features/explorer/routes";
import { projectRoutes } from "@/features/project/router";
import { editorRoutes } from "@/features/editor/routes";
import { chatBotRoutes } from "@/features/agent/router";

export const appRoutes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { path: "/", children: dashboardRoutes },
      { path: "/explorer", children: explorerRoutes },
      { path: "/project", children: projectRoutes },
      { path: "/editor", children: editorRoutes },
      { path: "/chat", children: chatBotRoutes },
    ],
  },

  { path: "*", element: <NotFound /> },
];
