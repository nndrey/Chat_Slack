import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { TextInput, ActionIcon } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";

import { useSendMessage } from "../api/useSendMessage";
import { useChatStore } from "../store";

const NewMessageForm = () => {
  const channelId = useChatStore((s) => s.currentChannelId);
  const [value, setValue] = useState("");
  const { mutate, isPending } = useSendMessage();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!channelId) return;
        if (value.trim() === "") {
          setValue("");
          return;
        }
        mutate(
          { body: value.trim(), channelId },
          {
            onSuccess: () => setValue(""),
            onError: () =>
              notifications.show({
                message: "Не удалось отправить сообщение",
                color: "red",
              }),
          },
        );
      }}
    >
      <TextInput
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
        disabled={isPending}
        placeholder="Введите сообщение..."
        rightSection={
          <ActionIcon type="submit" disabled={isPending} variant="light" color="blue">
            <IconArrowRight size={18} />
          </ActionIcon>
        }
      />
    </form>
  );
};

export default NewMessageForm;
