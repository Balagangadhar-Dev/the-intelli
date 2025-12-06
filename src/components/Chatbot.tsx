import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader2, AlertCircle } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { COMPANY_CONTEXT } from '../data/companyContext';

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Hello! I'm IntelliBot. How can I help you transform your business today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Check for API Key
  useEffect(() => {
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (envKey) {
      setApiKey(envKey);
    } else {
      setShowKeyInput(true);
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    if (!apiKey) {
      setShowKeyInput(true);
      return;
    }

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const chat = model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: COMPANY_CONTEXT }],
          },
          {
            role: "model",
            parts: [{ text: "Understood. I am IntelliBot, ready to assist with information about The Intelli, LLC." }],
          },
          // Convert previous messages to history format if needed, 
          // but for this simple implementation, we'll just rely on the system prompt context 
          // and the current session context maintained by startChat object if we persisted it.
          // For a stateless functional approach, we often re-send context or maintain the chat object.
          // Here, let's rebuild history slightly for better context retention in this session.
          ...messages.slice(1).map(m => ({
             role: m.role,
             parts: [{ text: m.text }]
          }))
        ],
      });

      const result = await chat.sendMessage(userMessage);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to my neural core. Please check your API key or try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      setShowKeyInput(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-8 z-50 p-4 bg-intelli-blue text-white rounded-full shadow-[0_4px_20px_rgba(32,78,184,0.4)] hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 right-4 md:right-8 z-50 w-[90vw] md:w-[400px] max-h-[600px] h-[70vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-intelli-blue p-4 flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold">IntelliBot</h3>
                <p className="text-blue-100 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-intelli-green rounded-full animate-pulse" />
                  Online
                </p>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {showKeyInput ? (
                 <div className="p-6 bg-white rounded-xl border border-orange-200 shadow-sm">
                    <div className="flex items-center gap-2 text-orange-600 mb-4">
                        <AlertCircle className="w-5 h-5" />
                        <h4 className="font-bold">API Key Required</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                        To enable IntelliBot, please enter your Gemini API Key. 
                        You can get one from Google AI Studio.
                    </p>
                    <form onSubmit={handleKeySubmit}>
                        <input 
                            type="password" 
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Paste API Key here..."
                            className="w-full p-3 border border-gray-300 rounded-lg mb-3 focus:border-intelli-blue focus:outline-none text-sm"
                        />
                        <button type="submit" className="w-full bg-intelli-blue text-white py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors">
                            Activate Bot
                        </button>
                    </form>
                    <p className="text-xs text-gray-400 mt-3">
                        Note: For production, add VITE_GEMINI_API_KEY to your .env file.
                    </p>
                 </div>
              ) : (
                messages.map((msg, idx) => (
                    <div
                    key={idx}
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        msg.role === 'user' ? 'bg-gray-200' : 'bg-intelli-blue/10'
                    }`}>
                        {msg.role === 'user' ? <User className="w-5 h-5 text-gray-600" /> : <Bot className="w-5 h-5 text-intelli-blue" />}
                    </div>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user' 
                        ? 'bg-intelli-blue text-white rounded-br-none' 
                        : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'
                    }`}>
                        {msg.text}
                    </div>
                    </div>
                ))
              )}
              {isLoading && (
                <div className="flex items-start gap-3">
                   <div className="w-8 h-8 rounded-full bg-intelli-blue/10 flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5 text-intelli-blue" />
                   </div>
                   <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none shadow-sm">
                     <Loader2 className="w-5 h-5 text-intelli-blue animate-spin" />
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !showKeyInput && handleSend()}
                  disabled={showKeyInput || isLoading}
                  placeholder={showKeyInput ? "Enter API Key above..." : "Ask about our services..."}
                  className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:border-intelli-blue focus:outline-none disabled:opacity-50"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || showKeyInput || isLoading}
                  className="p-3 bg-intelli-blue text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400">Powered by Gemini AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
