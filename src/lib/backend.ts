/** Whether this deployment has a database configured (booking, accounts and admin need one). */
export const hasBackend = () =>
  Boolean(
    import.meta.env["VITE_SUPABASE_URL"] ||
    (typeof process !== "undefined" && process.env["SUPABASE_URL"]),
  );
