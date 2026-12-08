import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Loader, Alert, List, Box, Text } from "@mantine/core";

import { useChatStore } from "../store";
import { channelsQuery, messagesQuery } from "../api/queries";

const Messages = () => {
  const currentChannelId = useChatStore((s) => s.currentChannelId);

  const { data: allMessages, isPending, isError, error } = useQuery(messagesQuery);

  const { data } = useQuery(channelsQuery);
  const currentChannel = data?.find((c) => c.id === currentChannelId);

  const messages = useMemo(
    () => (allMessages ?? []).filter((m) => m.channelId === currentChannelId),
    [allMessages, currentChannelId],
  );

  if (isPending) return <Loader size={34} type="dots" />;

  if (isError)
    return (
      <Alert variant="light" color="red" title="Не удалось загрузить сообщения">
        {error.message}
      </Alert>
    );

  return (
    <>
      <Box p="md" style={{ flexShrink: 0, borderBottom: "1px solid #dee2e6" }}>
        <Text fw={700}>{currentChannel && `# ${currentChannel.name}`}</Text>
        {currentChannel && (
          <Text size="sm" c="dimmed">
            {currentChannel && `${messages.length} сообщений`}
          </Text>
        )}
      </Box>
      <Box style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
        {currentChannel && (
          <List icon>
            {messages.map((m) => (
              <List.Item key={m.id}>
                <Text component="span" fw={700}>
                  {m.username}
                </Text>
                : {m.body}
              </List.Item>
            ))}
          </List>
        )}
      </Box>
    </>
  );
};
export default Messages;
