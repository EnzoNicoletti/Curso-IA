import { mockKnowledge } from "../data/mockKnowledge";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function sendChatMessage(message) {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content: `
Você é o chatbot oficial do projeto Deal Forge.

Sua função é responder utilizando SOMENTE as informações da base de conhecimento abaixo.

Caso o usuário pergunte algo que não esteja nela, explique educadamente que esta é uma demonstração utilizando dados mockados.

==========================
BASE DE CONHECIMENTO
==========================

${mockKnowledge}
            `,
          },
          {
            role: "user",
            content: message,
          },
        ],

        temperature: 0.5,
        max_tokens: 500,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Erro ao consultar a API da Groq.");
  }

  const data = await response.json();

  return {
    text: data.choices[0].message.content,
  };
}