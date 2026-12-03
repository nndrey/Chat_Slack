import { useChatStore } from "../store";

export const useIsLogged = () => useChatStore((state) => !!state.token);
