import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "event-emitter",
  title: "Typed Event Emitter",
  difficulty: "advanced",
  topics: ["generics", "classes"],
  kind: "implement",
  estMinutes: 12,
  prompt: `Implement a typed \`Emitter\`. The generic \`Events\` maps event names to their payload types.

- \`on(event, listener)\` registers a listener for an event.
- \`emit(event, payload)\` calls every listener registered for that event, in registration order.
- Emitting an event with no listeners does nothing.

The payload type must match the event — that's the whole point of the generic.`,
  starterCode: `type Listener<T> = (payload: T) => void;

class Emitter<Events extends Record<string, unknown>> {
  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    // TODO
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    // TODO
  }
}`,
  tests: `type MyEvents = { login: { user: string }; logout: undefined };

test("calls listeners in order with the payload", () => {
  const emitter = new Emitter<MyEvents>();
  const seen: string[] = [];
  emitter.on("login", (p) => seen.push(p.user));
  emitter.on("login", (p) => seen.push("again:" + p.user));
  emitter.emit("login", { user: "ada" });
  expect(seen).toEqual(["ada", "again:ada"]);
});
test("emitting with no listeners is a no-op", () => {
  const emitter = new Emitter<MyEvents>();
  emitter.emit("logout", undefined);
  expect(true).toBe(true);
});`,
  solution: `type Listener<T> = (payload: T) => void;

class Emitter<Events extends Record<string, unknown>> {
  private listeners: { [K in keyof Events]?: Listener<Events[K]>[] } = {};

  on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void {
    (this.listeners[event] ??= []).push(listener);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    for (const listener of this.listeners[event] ?? []) {
      listener(payload);
    }
  }
}`,
  hints: [
    "Store listeners in a record mapping each event key to an array of listeners.",
    "A mapped type works well: { [K in keyof Events]?: Listener<Events[K]>[] }.",
  ],
};

export default challenge;
