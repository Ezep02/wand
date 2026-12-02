import { createBrowserRouter, RouterProvider } from "react-router";
import { Suspense } from "react";
import { appRoutes } from "./routes";
import PageSkeleton from "../pages/PageSkeleton";
import Providers from "../providers/Providers";

const router = createBrowserRouter(appRoutes);

export default function AppRouter() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </Suspense>
  );
}

