import { useMutation } from "@tanstack/react-query";
import { request } from "./request";
import { useChatStore } from "../store";

export const useSendMessage = () =>
  useMutation({
    mutationFn: (variables) => {
      const { token, username } = useChatStore.getState();
      return request("POST", "/messages", { token, body: { ...variables, username } });
    },
  });
