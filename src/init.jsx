import debug from "debug";
import { QueryClientProvider } from "@tanstack/react-query";

import App from "./components/App";
import { queryClient } from "./queryClient";

const logSocket = debug("chat:socket");

const init = async (socket) => {
  socket.on("newMessage", logSocket);

  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
};

export default init;
