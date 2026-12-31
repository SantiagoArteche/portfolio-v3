import { translate } from "../../languages";
import { FiArrowUpRight } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { useContext } from "react";
import { ChatBotContext, LanguageContext } from "../../Context";
export const ChatBot = () => {
  const { language } = useContext(LanguageContext);
  const { changeChatState } = useContext(ChatBotContext);
  return (
    <button className="card tile chatBot" onClick={changeChatState}>
      <RiRobot2Line />
      <div>{translate(language, "chat_title")}</div>
      <FiArrowUpRight className="arrow" />
    </button>
  );
};
