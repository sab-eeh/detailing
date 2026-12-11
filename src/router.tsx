import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      // Serve cached data for 30s and skip refetch-on-focus storms; mutations invalidate explicitly.
      queries: { staleTime: 30_000, refetchOnWindowFocus: false, retry: 1 },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Start loading a route's code and data when a link is hovered or focused.
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
