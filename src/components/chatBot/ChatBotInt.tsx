import { translate } from "../../languages";
import { useFormik } from "formik";
import { useState, useContext } from "react";
import { ChatBotContext, LanguageContext } from "../../Context";
import { ChatBotIntPresentational } from "./ChatBotIntPresentational";

export const ChatBotInt = () => {
  const [message, setMessage] = useState("");
  const [messageSend, setMessageSend] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const { changeChatState, chatOn } = useContext(ChatBotContext);
  const { language } = useContext(LanguageContext);

  const { handleSubmit, handleChange, resetForm, values } = useFormik({
    initialValues: {
      prompt: "",
    },

    onSubmit: async ({ prompt }) => {
      if (!prompt.trim() || thinking) return;
      resetForm();
      setMessageSend(prompt);
      setMessage("");
      setThinking(true);
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: prompt.trim() }),
        });
        if (!response.ok) throw new Error("Chat unavailable");
        const { text } = await response.json();
        if (typeof text !== "string" || !text.trim())
          throw new Error("Empty reply");
        setMessage(text.replace(/[*#]/g, ""));
      } catch {
        setMessage(translate(language, "chat_error"));
      } finally {
        setThinking(false);
      }
    },
    validateOnChange: false,
  });
  return (
    <ChatBotIntPresentational
      message={message}
      messageSend={messageSend}
      thinking={thinking}
      changeChatState={changeChatState}
      chatOn={chatOn}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      language={language}
      values={values}
    />
  );
};
