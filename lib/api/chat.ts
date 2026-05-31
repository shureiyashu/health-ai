import { Message } from "@/app/chatbot/page"

export async function sendMessageToApi(message: string, language: string, messages: Message[]) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      language,
      messages: messages.map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.content,
      })),
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to get response from AI")
  }

  const data = await response.json()
  return data.response
}