import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL kept stable: the redesigned site is a single page.
export const Route = createFileRoute("/faq")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "faq", statusCode: 301 });
  },
});
