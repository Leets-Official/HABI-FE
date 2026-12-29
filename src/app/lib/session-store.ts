import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * 현재 탭의 sessionStorage에만 보관하는 스토어를 만든다.
 *
 * 서버에는 sessionStorage가 없으므로 저장된 값을 자동으로 읽지 않는다.
 * 쓰는 화면의 useEffect에서 `store.persist.rehydrate()`를 호출한다.
 */
export function createSessionStore<T>(
  name: string,
  initializer: StateCreator<T, [["zustand/persist", unknown]]>,
) {
  return create<T>()(
    persist(initializer, {
      name,
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
    }),
  );
}
