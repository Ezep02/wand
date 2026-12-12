import { lazy } from "react";
import { Outlet, type RouteObject } from "react-router"

const ChatBot = lazy(() => import("./pages/ChatBot.tsx"));

export const chatBotRoutes: RouteObject[] = [
  {
    element: (
      <Outlet />
    ),
    children: [
      { index: true, element: <ChatBot /> },
    ]
  }
]
