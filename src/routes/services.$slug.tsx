import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL kept stable: service pages now open the booking flow with that service selected.
export const Route = createFileRoute("/services/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/book", search: { service: params.slug }, statusCode: 301 });
  },
});
