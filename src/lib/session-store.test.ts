import { expect, test } from "vitest";

import { createSessionStore } from "./session-store";

const createStore = () =>
  createSessionStore<{ step: number }>("test", () => ({ step: 0 }));

test("바꾼 값을 sessionStorage에만 저장한다", () => {
  createStore().setState({ step: 2 });

  expect(sessionStorage.getItem("test")).toContain('"step":2');
  expect(localStorage.getItem("test")).toBeNull();
});

test("rehydrate를 호출해야 저장된 값을 불러온다", async () => {
  createStore().setState({ step: 2 });

  const store = createStore();
  expect(store.getState().step).toBe(0);

  await store.persist.rehydrate();
  expect(store.getState().step).toBe(2);
});
