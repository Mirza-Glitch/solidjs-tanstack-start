import { createFileRoute } from "@tanstack/solid-router";
import Counter, { getServerTime } from "~/components/Counter";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  loader: async () => {
    const time = await getServerTime();
    console.log("loader running...");
    return { time };
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();
  console.log("data: ", data().time);

  return (
    <main>
      <h1>Hello world!</h1>
      <Counter />
    </main>
  );
}
