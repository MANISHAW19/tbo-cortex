"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";

// FIX 1: Define the prop type so TypeScript knows we accept a function
interface ChatProps {
  onActionReceived: (action: string, data: any) => void;
}

// FIX 2: Accept the prop in the function definition
export function ChatInterface({ onActionReceived }: ChatProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello Agent. Cortex Core is online." }
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    // 1. Add User Message to UI
    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      // 2. Send to Python Backend
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      
      const data = await res.json();

      // 3. Add AI Response to UI
      setMessages((prev) => [...prev, { role: "ai", content: data.response }]);

      // FIX 3: Pass EVERYTHING including guardian_data
      if (data.action && data.action !== "NONE") {
        // We pass the WHOLE data object, not just data.data
        onActionReceived(data.action, data); 
      }

    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { role: "ai", content: "⚠️ Error: Cannot connect to Cortex Brain." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* Header */}
      <div className="h-16 flex items-center px-4 border-b border-gray-100 bg-gray-50">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white mr-3 shadow-md">
          <Bot size={20} />
        </div>
        <div>
          <h1 className="font-bold text-gray-800">TBO Cortex</h1>
          <p className="text-xs text-green-600 font-medium flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System Online
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/30">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${msg.role === "ai" ? "bg-blue-100 text-blue-600" : "bg-gray-800 text-white"}`}>
              {msg.role === "ai" ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className={`p-3 rounded-2xl shadow-sm text-sm max-w-[80%] ${msg.role === "ai" ? "bg-white text-gray-700 border border-gray-100 rounded-tl-none" : "bg-blue-600 text-white rounded-tr-none"}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
           <div className="flex gap-3">
             <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"><Bot size={16} /></div>
             <div className="text-xs text-gray-400 flex items-center">Cortex is thinking...</div>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Command Agent Umbra..." 
            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-500 block p-4 pr-12 transition-all outline-none"
          />
          <button 
            onClick={sendMessage}
            className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors shadow-sm"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}