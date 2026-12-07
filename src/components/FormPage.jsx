import { Button, Group, TextInput, Text, PasswordInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { queryClient } from "../queryClient";

import { useChatStore } from "../store";
import { useIsLogged } from "../hooks/useIsLogged";

const showMessageError = (stateError) => {
  switch (stateError) {
    case 401:
      return "Неверный логин или пароль!";
    default:
      return "Что-то пошло не так. Попробуйте ещё раз";
  }
};

const FormPage = () => {
  const login = useChatStore((state) => state.login);
  const error = useChatStore((state) => state.error);
  const isLogged = useIsLogged();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogged) {
      navigate("/", { replace: true });
      queryClient.clear();
    }
  }, [isLogged, navigate]);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      password: "",
    },
    validate: {
      name: (value) => (value.trim().length > 4 ? null : "Имя должно быть более 4 символов"),
      password: (value) => (value.trim().length > 4 ? null : "Пароль должен быть более 4 символов"),
    },
  });

  return (
    <form onSubmit={form.onSubmit((values) => login(values))}>
      <Text fz={30} ta="center" mt="lg" pb="md" fw={900}>
        Войти
      </Text>
      <TextInput label="Ваш ник" key={form.key("name")} {...form.getInputProps("name")} />
      <PasswordInput
        label="Пароль"
        key={form.key("password")}
        {...form.getInputProps("password")}
      />

      {error && <Text c="red">{showMessageError(error)}</Text>}

      <Group mt="md">
        <Button
          type="submit"
          loading={form.submitting}
          fullWidth
          variant="subtle"
          color="cyan"
          c="cyan"
          styles={{
            root: {
              transition: "background-color 0.3s ease, color 0.3s ease",
            },
          }}
        >
          Войти
        </Button>
      </Group>
    </form>
  );
};

export default FormPage;
