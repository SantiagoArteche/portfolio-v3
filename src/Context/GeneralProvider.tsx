import type { PropsWithChildren } from "react";
import { ChatBotContextProvider } from "./ChatBotContext";
import { DarkModeContextProvider } from "./DarkModeContext";
import { LanguageContextProvider } from "./LanguageContext";

export const GeneralProvider = ({ children }: PropsWithChildren) => {
  return (
    <ChatBotContextProvider>
      <DarkModeContextProvider>
        <LanguageContextProvider>{children}</LanguageContextProvider>
      </DarkModeContextProvider>
    </ChatBotContextProvider>
  );
};
