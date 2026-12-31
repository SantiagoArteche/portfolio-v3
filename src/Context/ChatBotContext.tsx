import { createContext, useState, type PropsWithChildren } from "react";

export type ChatDisplay = "none" | "block";

export const ChatBotContext = createContext<{
  chatOn: ChatDisplay;
  changeChatState: () => void;
}>({
  chatOn: "none",
  changeChatState: () => {
    throw new Error("Missing ChatBotContextProvider");
  },
});

export const ChatBotContextProvider = ({ children }: PropsWithChildren) => {
  const [chatOn, setChatOn] = useState<ChatDisplay>("none");
  const changeChatState = () => {
    setChatOn(chatOn === "none" ? "block" : "none");
  };
  const data = { changeChatState, chatOn };
  return (
    <ChatBotContext.Provider value={data}>{children}</ChatBotContext.Provider>
  );
};
