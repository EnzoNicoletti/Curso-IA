import { useChat } from "../../context/ChatContext";
import MessageList from "./MessageList";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const { messages, isTyping } = useChat();

  return (
    <section className="chat-window">
      <MessageList messages={messages} />
      {isTyping && <TypingIndicator />}
      <ChatInput />
    </section>
  );
}