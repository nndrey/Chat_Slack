import { request } from "../api/request";

export const createAuthSlice = (set) => ({
  token: null,
  username: null,
  error: null,
  login: async (values) => {
    try {
      const { token } = await request("POST", "/login", {
        body: { username: values.name, password: values.password },
      });
      set({ token, username: values.name, error: null }, undefined, "chat/login");
    } catch (error) {
      const errorStatus = error instanceof Error ? error.status : String(error);
      set({ error: errorStatus ?? "network" }, undefined, "chat/login");
    }
  },
  logout: () => set({ token: null, username: null, error: null }, undefined, "chat/logout"),
});
