import { request } from "./request";
import { useChatStore } from "../store";

export const channelsQuery = {
  queryKey: ["channels"],
  queryFn: async () => {
    const { token } = useChatStore.getState();
    if (!token) {
      const err = new Error("No token");
      err.status = 401;
      throw err;
    }
    return request("GET", "/channels", { token });
  },
};

export const messagesQuery = {
  queryKey: ["messages"],
  queryFn: async () => {
    const { token } = useChatStore.getState();
    if (!token) {
      const err = new Error("No token");
      err.status = 401;
      throw err;
    }
    return request("GET", "/messages", { token });
  },
};
