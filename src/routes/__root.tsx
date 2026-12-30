import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  redirect,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { BRAND } from "@/lib/brand";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow text-primary">404</p>
        <h1 className="mt-3 font-display text-5xl text-foreground">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => {
    // Brands without a database have no accounts or dashboard to show.
    if (!BRAND.hasBackend && /^\/(auth|account|admin|reset-password)(\/|$)/.test(location.pathname))
      throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${BRAND.productName} — Auto Detailing` },
      {
        name: "description",
        content: `${BRAND.productName}: ${BRAND.tagline} ${BRAND.positioning.join(", ")} auto detailing. Book online in minutes.`,
      },
      { name: "theme-color", content: LIGHT_FIRST ? "#dfe0dc" : "#0e0e0f" },
      // A pitch demo must never outrank the real business in search.
      ...(BRAND.isConcept ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { property: "og:site_name", content: BRAND.productName },
      { property: "og:type", content: "website" },
      { property: "og:image", content: BRAND.seo.image },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: BRAND.favicon },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..600&family=Instrument+Serif:ital@1&family=Inter:opsz,wght@14..32,400..800&family=Michroma&display=swap",
      },
      ...(BRAND.fontCss ? [{ rel: "stylesheet", href: BRAND.fontCss }] : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const LIGHT_FIRST = BRAND.defaultTheme === "light";
const THEME_SCRIPT = LIGHT_FIRST
  ? `try{if(localStorage.getItem("site-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`
  : `try{if(localStorage.getItem("site-theme")==="light")delete document.documentElement.dataset.theme}catch(e){}`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={LIGHT_FIRST ? undefined : "dark"}
      data-brand={BRAND.id}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved site theme before first paint to avoid a flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  useEffect(() => {
    if (!import.meta.env["VITE_SUPABASE_URL"] || !import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"])
      return;

    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      else queryClient.clear();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      {/* Lift toasts above the fixed booking bar on phones. */}
      <Toaster position="bottom-right" mobileOffset={{ bottom: 112 }} />
    </QueryClientProvider>
  );
}
