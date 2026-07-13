import { createContext, useContext, useMemo, useState } from "react";
import { sendChatMessage } from "../services/chatApi";

const ChatContext = createContext(null);

const initialMessages = [
  {
    id: crypto.randomUUID(),
    role: "bot",
    content:
      "Olá! Eu sou o chatbot do Deal Forge. Posso responder perguntas simuladas sobre jogos, preços, promoções e contexto do projeto.",
    timestamp: new Date().toISOString(),
  },
];

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const contextValue = useMemo(
    () => ({
      messages,
      isTyping,
      sendMessage: async (text) => {
        const userMessage = {
          id: crypto.randomUUID(),
          role: "user",
          content: text,
          timestamp: new Date().toISOString(),
        };

        setMessages((current) => [...current, userMessage]);
        setIsTyping(true);

        try {
          const response = await sendChatMessage(text);

          const botMessage = {
            id: crypto.randomUUID(),
            role: "bot",
            content: response.text,
            timestamp: new Date().toISOString(),
          };

          setMessages((current) => [...current, botMessage]);
        } catch (error) {
          const fallback = {
            id: crypto.randomUUID(),
            role: "bot",
            content:
              "Houve um erro ao processar sua mensagem. Tente novamente em instantes.",
            timestamp: new Date().toISOString(),
          };

          setMessages((current) => [...current, fallback]);
        } finally {
          setIsTyping(false);
        }
      },
    }),
    [messages, isTyping],
  );

  return (
    <ChatContext.Provider value={contextValue}>{children}</ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error("useChat deve ser usado dentro de ChatProvider");
  }

  return context;
}
