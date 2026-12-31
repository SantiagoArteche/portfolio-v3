import { FiArrowUpRight } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { useContext } from "react";
import { ChatBotContext } from "../../Context";
export const ChatBot = () => {
  const { changeChatState } = useContext(ChatBotContext);
  return (
    <button className="card tile chatBot" onClick={changeChatState}>
      <RiRobot2Line />
      <div>Chat</div>
      <FiArrowUpRight className="arrow" />
    </button>
  );
};
