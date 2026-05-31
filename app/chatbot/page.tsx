'use client';

import { useState } from 'react';
import Header from "@/components/header";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedMessage = '';

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]); // Placeholder

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const decodedChunk = decoder.decode(value, { stream: true });
        accumulatedMessage += decodedChunk;
        console.log('Accumulated Message:', accumulatedMessage);

        setMessages((prev) => {
          const updated = [...prev];
          const lastMessage = { ...updated[updated.length - 1] };
          lastMessage.content = accumulatedMessage;
          updated[updated.length - 1] = lastMessage;
          console.log('Updated Messages State:', updated);
          return updated;
        });
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, something went wrong.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto p-5">
      <Header />
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-8">MediAI Chatbot</h1>
      <div className="flex flex-col border border-gray-300 p-4 h-96 overflow-y-auto rounded-lg mb-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 p-2 rounded-lg max-w-[70%] text-base ${
                  msg.role === 'user' ? 'bg-blue-500 text-white self-end' : 'bg-gray-200 text-gray-800 self-start'
                }`}
              >
                <strong>{msg.role === 'user' ? 'You:' : 'MediAI:'}</strong> {msg.content}
              </div>
            ))}
            {isLoading && <div>Loading...</div>}
          </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Say something..."
          className="flex-grow p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          disabled={isLoading}
        >
          Send
        </button>
      </form>
    </div>
  );
}