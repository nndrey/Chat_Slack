import { Title, Button } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import { useChatStore } from "../store";
import { useIsLogged } from "../hooks/useIsLogged";

const ChatPage = () => {
  const isLogged = useIsLogged();
  const logout = useChatStore((state) => state.logout);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogged) {
      navigate("/login", { replace: true });
    }
  }, [isLogged, navigate]);

  return (
    <>
      <Title order={1}>There will be a chat here later...</Title>
      <Button onClick={logout}>выйти</Button>
    </>
  );
};

export default ChatPage;
