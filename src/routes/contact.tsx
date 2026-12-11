import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL kept stable: the redesigned site is a single page.
export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/book", statusCode: 301 });
  },
});
