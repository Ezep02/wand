import { lazy } from "react";
import { Outlet, type RouteObject } from "react-router"

const Explorer = lazy(() => import("./pages/Explorer.tsx"));

export const explorerRoutes: RouteObject[] = [
  {
    element: (
      <Outlet />
    ),
    children: [
      { index: true, element: <Explorer /> },
    ]
  }
]
