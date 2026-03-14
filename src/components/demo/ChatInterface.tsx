import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, Square, Loader2, Bot, User } from "lucide-react";
import type { Niche } from "./NicheSelector";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isAudio?: boolean;
}

interface ChatInterfaceProps {
  niche: Niche;
}

export default function ChatInterface({ niche }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Здравствуйте! Подскажите, пожалуйста, как к вам обращаться?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Reset chat when niche changes
  useEffect(() => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "assistant",
        content: "Здравствуйте! Подскажите, пожалуйста, как к вам обращаться?",
      },
    ]);
  }, [niche]);

  // Scroll to bottom on new message locally, preventing window scroll
  useEffect(() => {
    const chatContainer = document.getElementById('chat-scroll-container');
    if (chatContainer) {
      setTimeout(() => {
        // Check if user is scrolled near the bottom (allow 150px threshold)
        const isNearBottom = chatContainer.scrollHeight - chatContainer.scrollTop - chatContainer.clientHeight < 150;
        
        // Always scroll to bottom for the initial load or if they are already at the bottom
        if (messages.length <= 2 || isNearBottom) {
          chatContainer.scrollTo({
            top: chatContainer.scrollHeight,
            behavior: 'smooth'
          });
        }
      }, 50);
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content: text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const apiMessages = newMessages.map(({ role, content }) => ({ role, content }));
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, niche }),
      });

      const data = await response.json();
      
      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now().toString(), role: "assistant", content: data.reply.content },
        ]);
      } else {
        throw new Error(data.error || "Unknown error");
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "assistant", content: "Произошла ошибка при получении ответа." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
          stream.getTracks().forEach((track) => track.stop());
          await handleAudioUpload(audioBlob);
        };

        mediaRecorder.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Microphone access error:", error);
        alert("Пожалуйста, разрешите доступ к микрофону для использования голосовых сообщений.");
      }
    }
  };

  const handleAudioUpload = async (audioBlob: Blob) => {
    // Show temporary voice message indicator
    const tempId = Date.now().toString();
    setMessages((prev) => [...prev, { id: tempId, role: "user", content: "🎤 [Голосовое сообщение]", isAudio: true }]);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", audioBlob, "audio.webm");

      const response = await fetch("/api/speech-to-text", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      
      if (data.text) {
        // Update temporary message with actual text
        setMessages((prev) => prev.map(msg => msg.id === tempId ? { ...msg, content: data.text, isAudio: false } : msg));
        
        // Then send text to chat
        const apiMessages = [...messages.map(m => ({ role: m.role, content: m.content })), { role: "user", content: data.text }];
        const chatResponse = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages, niche }),
        });

        const chatData = await chatResponse.json();
        if (chatData.reply) {
          setMessages((prev) => [
            ...prev,
            { id: Date.now().toString(), role: "assistant", content: chatData.reply.content },
          ]);
        }
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error("Audio processing error:", error);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "assistant", content: "Проблема с распознаванием голоса." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="demo-chat-interface" className="w-full max-w-2xl mx-auto bg-[#0a0a0a] border border-surface-border rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[600px] relative">
      {/* Chat Header */}
      <div className="bg-surface border-b border-surface-border p-4 flex items-center space-x-3 z-10">
        <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30">
          <Bot className="text-gold" size={24} />
        </div>
        <div>
          <h3 className="font-bold text-text-main">ZEUS AI Ассистент</h3>
          <p className="text-xs text-green-400 flex items-center">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
            online
          </p>
        </div>
      </div>

      {/* Chat Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>

      {/* Messages Area */}
      <div id="chat-scroll-container" className="flex-1 overflow-y-auto p-4 space-y-4 relative z-0 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm md:text-base leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-gold text-black rounded-br-none font-medium shadow-lg shadow-gold/20"
                    : "bg-surface border border-surface-border text-text-main rounded-bl-none shadow-md"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              key="loading-indicator"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-surface border border-surface-border text-text-main rounded-2xl rounded-bl-none px-4 py-3 flex space-x-2 items-center">
                <motion.div className="w-2.5 h-2.5 bg-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} />
                <motion.div className="w-2.5 h-2.5 bg-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                <motion.div className="w-2.5 h-2.5 bg-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-surface border-t border-surface-border flex items-center space-x-2 z-10">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSend(input);
            }
          }}
          placeholder="Написать сообщение..."
          className="flex-1 bg-[#0a0a0a] text-text-main placeholder-text-muted border border-surface-border rounded-full px-5 py-3 focus:outline-none focus:border-gold/50 transition-colors"
          disabled={isLoading || isRecording}
        />
        
        {input.trim() ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSend(input)}
            className="w-12 h-12 bg-gold flex justify-center items-center rounded-full text-black shadow-lg shadow-gold/20"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="ml-1" />}
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleRecording}
            className={`w-12 h-12 flex justify-center items-center rounded-full transition-colors ${
              isRecording 
                ? "bg-red-500 text-white animate-pulse" 
                : "bg-surface-border text-text-muted hover:bg-surface-border/80"
            }`}
            disabled={isLoading}
          >
            {isRecording ? <Square size={20} className="fill-current" /> : <Mic size={20} />}
          </motion.button>
        )}
      </div>
    </div>
  );
}
