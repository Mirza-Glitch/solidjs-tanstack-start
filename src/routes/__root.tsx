/// <reference types="vite/client" />
import { createRootRoute, Link, Outlet } from "@tanstack/solid-router";
import appCss from "~/styles/app.css?url";
import * as Solid from "solid-js";
import { TanStackRouterDevtools } from "@tanstack/solid-router-devtools";

export const Route = createRootRoute({
  head: async () => ({
    links: [{ rel: "stylesheet", href: appCss }],
    meta: [
      { name: "description", content: "SolidStart" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SolidStart" },
      { name: "description", content: "SolidStart" },
      { lang: "en" },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: Solid.JSX.Element }) {
  return (
    <>
      <div>
        <Link to="/">Index</Link>
        <Link to="/about">About</Link>
      </div>
      {children}
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
