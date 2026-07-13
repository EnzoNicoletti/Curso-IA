import { useState } from "react";
import { useChat } from "../../context/ChatContext";

export default function ChatInput() {
  const [value, setValue] = useState("");
  const { sendMessage, isTyping } = useChat();

  async function handleSubmit(event) {
    event.preventDefault();

    const text = value.trim();
    if (!text || isTyping) return;

    setValue("");
    await sendMessage(text);
  }

  return (
    <div className="chat-input-area">
      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          className="chat-input"
          type="text"
          placeholder="Digite sua mensagem..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="chat-button" type="submit" disabled={isTyping}>
          Enviar
        </button>
      </form>
    </div>
  );
}