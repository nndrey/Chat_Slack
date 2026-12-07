import { AppShell, Group, Button, Text, Box, ActionIcon, TextInput } from "@mantine/core";
import { IconPlus, IconArrowRight } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import { useChatStore } from "../store";
import { useIsLogged } from "../hooks/useIsLogged";
import Channels from "./Channels";
import Messages from "./Messages";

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
      <AppShell header={{ height: 60 }} padding="md">
        <AppShell.Header>
          <Group justify="space-between" w="100%" h="100%">
            <Text size="lg" pl="8%" fw={900}>
              Hexlet Chat
            </Text>
            <Button
              onClick={() => {
                navigate("/login", { replace: true });
                logout();
              }}
              variant="subtle"
              size="md"
              mr="7%"
            >
              выйти
            </Button>
          </Group>
        </AppShell.Header>
        <AppShell.Main h="100vh">
          <Box
            h="100%"
            style={{
              display: "flex",
              border: "1px solid #dee2e6",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <Box
              w={250}
              style={{
                flexShrink: 0,
                borderRight: "1px solid #dee2e6",
                backgroundColor: "#f8f9fa",
              }}
            >
              <Group justify="space-between" p="md">
                <Text fw={700}>Каналы</Text>
                <ActionIcon variant="light" color="blue" aria-label="Добавить канал">
                  <IconPlus size={18} />
                </ActionIcon>
              </Group>
              <Box>
                <Channels />
              </Box>
            </Box>

            <Box style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
              <Messages />
              {/* Форма ввода */}
              <Box p="md" style={{ flexShrink: 0 }}>
                <TextInput
                  placeholder="Введите сообщение..."
                  rightSection={
                    <ActionIcon variant="light" color="blue">
                      <IconArrowRight size={18} />
                    </ActionIcon>
                  }
                />
              </Box>
            </Box>
          </Box>
        </AppShell.Main>
      </AppShell>
    </>
  );
};

export default ChatPage;
