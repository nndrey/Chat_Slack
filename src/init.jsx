import { QueryClientProvider } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";

import App from "./components/App";
import { queryClient } from "./queryClient";

const init = async (socket) => {
  socket.on("newMessage", (message) => {
    queryClient.setQueryData(["messages"], (oldData) => [...(oldData ?? []), message]);
  });

  socket.on("connect", () => {
    queryClient.invalidateQueries({ queryKey: ["messages"] });
    queryClient.invalidateQueries({ queryKey: ["channels"] });
    notifications.show({ message: "Соединение восстановлено", color: "green" });
  });

  socket.on("disconnect", () => {
    notifications.show({ message: "Соединение потеряно", color: "orange" });
  });

  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
};

export default init;
