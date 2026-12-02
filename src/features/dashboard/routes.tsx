import { lazy } from "react";
import { Outlet, type RouteObject } from "react-router"

const Dashboard = lazy(() => import("./pages/Dashboard"));

export const dashboardRoutes: RouteObject[] = [
  {
    element: (
      <Outlet />
    ),
    children: [
      { index: true, element: <Dashboard /> },
    ]
  }
]
