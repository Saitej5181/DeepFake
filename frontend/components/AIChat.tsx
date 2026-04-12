import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
  type?: "analysis" | "chat";
  data?: any;
}

interface AIChatProps {
  result?: any;
}

export default function AIChat({ result }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: "Hi! I'm MedVerify AI Assistant. I can help you understand document analysis results, explain risks, and answer questions about medical document verification.",
        type: "chat"
      }
    ]);
  }, []);

  useEffect(() => {
    if (result) {
      const contextMessage: Message = {
        sender: "bot",
        text: `I've analyzed your document. Trust Score: ${result.trustScore}%. ${
          result.trustScore < 50 
            ? "⚠️ High risk detected. Would you like me to explain the findings?" 
            : result.trustScore < 80 
            ? "⚠️ Some anomalies found. Ask me about specific concerns." 
            : "✅ Document looks authentic. Any questions?"
        }`,
        type: "analysis",
        data: result
      };
      setMessages(prev => [...prev, contextMessage]);
      setIsOpen(true);
    }
  }, [result]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (overrideText?: string) => {
    const text = overrideText ?? input;
    if (!text.trim()) return;

    const userMessage: Message = { sender: "user", text };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          user_input: text,
          context: result 
        })
      });

      const data = await res.json();
      
      const botMessage: Message = {
        sender: "bot",
        text: data.response || data.text || JSON.stringify(data),
        type: data.type || "chat",
        data: data
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [...prev, {
        sender: "bot",
        text: "Sorry, I'm having trouble connecting. Please try again.",
        type: "chat"
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action: string) => sendMessage(action);

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.5 }}
      >
        {isOpen ? (
          <span className="material-symbols-outlined text-white text-2xl">close</span>
        ) : (
          <span className="material-symbols-outlined text-white text-2xl">chat</span>
        )}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-lg shadow-2xl z-40 flex flex-col overflow-hidden border border-slate-200"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring" }}
          >
            {/* Header */}
            <div className="bg-blue-600 p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold">AI Assistant</h3>
                <p className="text-white/80 text-xs">Ask me anything</p>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            </div>

            {/* Quick Actions */}
            {result && (
              <div className="p-3 bg-slate-50 border-b border-slate-200">
                <p className="text-xs text-slate-600 mb-2 font-medium">Quick Actions:</p>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className="text-xs px-3 py-1.5 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors font-medium"
                    onClick={() => handleQuickAction("Explain the analysis results")}
                  >
                    📊 Explain
                  </button>
                  <button
                    className="text-xs px-3 py-1.5 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors font-medium"
                    onClick={() => handleQuickAction("What are the main risks?")}
                  >
                    ⚠️ Risks
                  </button>
                  <button
                    className="text-xs px-3 py-1.5 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors font-medium"
                    onClick={() => handleQuickAction("What should I do next?")}
                  >
                    💡 Next Steps
                  </button>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.sender === "user" 
                      ? "bg-blue-600" 
                      : "bg-slate-300"
                  }`}>
                    {msg.sender === "user" ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-slate-700" />
                    )}
                  </div>
                  <div className={`flex-1 ${msg.sender === "user" ? "text-right" : ""}`}>
                    <div className={`inline-block p-3 rounded-lg max-w-[85%] ${
                      msg.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-slate-900 border border-slate-200"
                    }`}>
                      {msg.type === "analysis" && msg.data ? (
                        <div className="space-y-2">
                          <p className="text-sm">{msg.text}</p>
                          <div className="mt-2 pt-2 border-t border-slate-200 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span>Pixel Tampering:</span>
                              <span className="font-semibold">{msg.data.pixelTamper?.score}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>DeepFake:</span>
                              <span className="font-semibold">{msg.data.deepfakeFace?.score}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Metadata:</span>
                              <span className="font-semibold">{msg.data.metadataFlags?.score}%</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 px-2">
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-slate-700" />
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-200 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-slate-50 text-slate-900 placeholder-slate-400 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm border border-slate-200"
                  disabled={loading}
                />
                <button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="bg-blue-600 hover:bg-blue-700 p-2.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
