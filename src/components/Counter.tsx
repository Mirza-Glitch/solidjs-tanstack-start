import { createServerFn, useServerFn } from "@tanstack/solid-start";
import { createSignal } from "solid-js";
import "./Counter.css";

export const getServerTime = createServerFn().handler(async () => {
  // Return the current time
  console.log("getServerTime");
  return new Date().toISOString();
});

export default function Counter() {
  const [count, setCount] = createSignal(0);
  const getTime = useServerFn(getServerTime);

  return (
    <button
      class="increment"
      onClick={async () => {
        const time = await getTime();
        console.log("time: ", time);
        setCount(count() + 1);
      }}
      type="button"
    >
      Clicks: {count()}
    </button>
  );
}
