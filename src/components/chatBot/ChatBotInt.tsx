import { useFormik } from "formik";
import { useState, useContext } from "react";
import { ChatBotContext, LanguageContext } from "../../Context";
import { ChatBotIntPresentational } from "./ChatBotIntPresentational";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_KEY ?? "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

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
        const result = await model.generateContent(prompt);
        setMessage(result.response.text().replace(/[*#]/g, ""));
      } catch {
        setMessage(
          language === "ES"
            ? "No pude responder. Intentá de nuevo más tarde."
            : "I couldn't reply. Please try again later.",
        );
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
