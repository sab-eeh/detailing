import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL kept stable: the redesigned site is a single page.
export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "about", statusCode: 301 });
  },
});
