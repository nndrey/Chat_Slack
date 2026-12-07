import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader, Alert, NavLink } from "@mantine/core";

import { useChatStore } from "../store";
import { channelsQuery } from "../api/queries";

const Channels = () => {
  const setCurrentChannelId = useChatStore((s) => s.setCurrentChannelId);
  const currentChannelId = useChatStore((s) => s.currentChannelId);

  const { data, isPending, isError, error } = useQuery(channelsQuery);

  useEffect(() => {
    if (currentChannelId) return;

    const general = data?.find((c) => c.name === "general");
    if (general) setCurrentChannelId(general.id);
  }, [data, currentChannelId, setCurrentChannelId]);

  if (isPending) return <Loader size={34} type="dots" />;

  if (isError)
    return (
      <Alert variant="light" color="red" title="Не удалось загрузить каналы">
        {error.message}
      </Alert>
    );

  return data.map((c) => (
    <NavLink
      key={c.id}
      active={currentChannelId === c.id}
      label={c.name}
      leftSection="#"
      pl="md"
      onClick={() => setCurrentChannelId(c.id)}
    />
  ));
};
export default Channels;
