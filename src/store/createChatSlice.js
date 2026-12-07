export const createChatSlice = (set) => ({
  currentChannelId: null,
  setCurrentChannelId: (channelId) =>
    set(
      (s) => (channelId === s.currentChannelId ? {} : { currentChannelId: channelId }),
      undefined,
      "chat/setCurrentChannelId",
    ),
});
