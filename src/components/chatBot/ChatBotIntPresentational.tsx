import { translate } from "../../languages";
import { useEffect, useRef } from "react";
import { FiSend, FiX } from "react-icons/fi";
import type { FormikProps } from "formik";
import type { ChatDisplay, Language } from "../../Context";

type Props = Pick<
  FormikProps<{ prompt: string }>,
  "handleSubmit" | "handleChange" | "values"
> & {
  chatOn: ChatDisplay;
  changeChatState: () => void;
  messageSend: string | null;
  message: string;
  thinking: boolean;
  language: Language;
};

export const ChatBotIntPresentational = ({
  chatOn,
  changeChatState,
  handleSubmit,
  handleChange,
  messageSend,
  message,
  thinking,
  language,
  values,
}: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (chatOn === "block") dialog.current?.showModal();
    else dialog.current?.close();
  }, [chatOn]);
  return (
    <dialog
      ref={dialog}
      aria-label={translate(language, "chat_title")}
      onCancel={changeChatState}
    >
      <form onSubmit={handleSubmit}>
        <h2>
          {translate(language, "chat_title")}
          <button
            type="button"
            onClick={changeChatState}
            aria-label={translate(language, "chat_close")}
          >
            <FiX />
          </button>
        </h2>
        <p>{translate(language, "chat_welcome")}</p>
        {messageSend && <p className="question">{messageSend}</p>}
        <div role="status">
          {thinking ? translate(language, "chat_thinking") : message}
        </div>
        <div className="composer">
          <input
            type="text"
            name="prompt"
            maxLength={1000}
            value={values.prompt}
            onChange={handleChange}
            aria-label={translate(language, "chat_question")}
            placeholder={translate(language, "chat_placeholder")}
          />
          <button
            disabled={thinking || !values.prompt.trim()}
            aria-label={translate(language, "chat_send")}
          >
            <FiSend />
          </button>
        </div>
      </form>
    </dialog>
  );
};
