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
  const es = language === "ES";
  return (
    <dialog ref={dialog} aria-label="Chat" onCancel={changeChatState}>
      <form onSubmit={handleSubmit}>
        <h2>
          Chat{" "}
          <button
            type="button"
            onClick={changeChatState}
            aria-label={es ? "Cerrar" : "Close"}
          >
            <FiX />
          </button>
        </h2>
        <p>
          {es
            ? "Hola, soy el bot de Santiago. ¿Qué te gustaría saber?"
            : "Hi, I'm Santiago’s bot. What would you like to know?"}
        </p>
        {messageSend && <p className="question">{messageSend}</p>}
        <div role="status">
          {thinking ? (es ? "Pensando…" : "Thinking…") : message}
        </div>
        <div className="composer">
          <input
            type="text"
            name="prompt"
            value={values.prompt}
            onChange={handleChange}
            aria-label={es ? "Pregunta" : "Question"}
            placeholder={es ? "Escribí tu pregunta…" : "Ask a question…"}
          />
          <button
            disabled={thinking || !values.prompt.trim()}
            aria-label={es ? "Enviar" : "Send"}
          >
            <FiSend />
          </button>
        </div>
      </form>
    </dialog>
  );
};
