import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { createAuthSlice } from "./createAuthSlice";
import { createChatSlice } from "./createChatSlice";

const persistOptions = {
  name: "chat-token",
  partialize: (state) => ({ token: state.token, username: state.username }),
};

export const useChatStore = create(
  devtools(
    persist(
      immer((...arg) => ({
        ...createAuthSlice(...arg),
        ...createChatSlice(...arg),
      })),
      persistOptions,
    ),
    { name: "chat" },
  ),
);
