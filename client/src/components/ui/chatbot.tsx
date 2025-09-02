import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Code, Lightbulb, Coffee, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 Hey there! I'm Hamza's AI assistant. I can help you discover his skills, projects, and experience. What would you like to know?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([
    "💼 Tell me about his experience",
    "🛠️ What technologies does he use?", 
    "🚀 Show me his projects",
    "📞 How can I contact him?"
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const [conversationHistory, setConversationHistory] = useState<any[]>([]);

  const getBotResponse = async (userMessage: string): Promise<string> => {
    try {
      setIsTyping(true);
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          conversationHistory: conversationHistory
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      // Update conversation history
      const newHistory = [
        ...conversationHistory,
        { role: 'user', content: userMessage },
        { role: 'assistant', content: data.response }
      ];
      setConversationHistory(newHistory.slice(-20)); // Keep last 20 messages
      
      return data.response;
    } catch (error) {
      console.error('Chat error:', error);
      return "🤖 I'm having trouble connecting to my AI brain right now, but I can tell you that Muhammad Hamza is a skilled MERN stack developer with expertise in React, Node.js, mobile development, and AI integration. Feel free to explore his portfolio or contact him directly!";
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText("");
    setSuggestions([]); // Clear suggestions after user sends message

    // Get AI response
    const responseText = await getBotResponse(currentInput);
    
    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText,
      isBot: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, botResponse]);
    
    // Show contextual suggestions
    setTimeout(() => {
      if (currentInput.toLowerCase().includes('project')) {
        setSuggestions(["🛠️ What technologies were used?", "📱 Tell me about mobile apps", "💬 Any collaboration opportunities?"]);
      } else if (currentInput.toLowerCase().includes('contact')) {
        setSuggestions(["💼 What types of projects interest him?", "⏰ What's his availability?", "💰 What are his rates?"]);
      } else {
        setSuggestions(["🚀 Show me more projects", "💻 Technical expertise", "🤝 Let's collaborate"]);
      }
    }, 1000);
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion.replace(/[🔥💼🛠️🚀📞💻🤝⏰💰📱💬]/g, '').trim());
    setSuggestions([]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-24 left-6 z-50"
          >
            <motion.button
              onClick={() => setIsOpen(true)}
              className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              data-testid="button-open-chat"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <MessageCircle className="w-6 h-6" />
              </motion.div>
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            className="fixed bottom-6 left-6 w-80 h-96 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl z-50 border border-gray-200 dark:border-gray-700"
          >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">AI Assistant</h3>
              <p className="text-xs text-white/80">Always online</p>
            </div>
          </div>
          <Button
            onClick={() => setIsOpen(false)}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-1 h-auto"
            data-testid="button-close-chat"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="h-64 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} animate-slideUp`}
            >
              <div className={`max-w-xs rounded-2xl p-3 ${
                message.isBot 
                  ? 'bg-white dark:bg-gray-700 text-foreground shadow-md' 
                  : 'bg-gradient-to-r from-primary to-accent text-white'
              }`}>
                <div className="flex items-start space-x-2">
                  {message.isBot && (
                    <Bot className="w-4 h-4 mt-1 text-primary" />
                  )}
                  {!message.isBot && (
                    <User className="w-4 h-4 mt-1 text-white" />
                  )}
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start animate-slideUp">
              <div className="bg-white dark:bg-gray-700 rounded-2xl p-3 shadow-md">
                <div className="flex items-center space-x-2">
                  <Bot className="w-4 h-4 text-primary" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 transition-all duration-200 hover:scale-105"
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
          <div className="flex space-x-2">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about Muhammad's work..."
              className="flex-1 rounded-xl border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
              data-testid="input-chat-message"
            />
            <motion.button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl px-4 py-2 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}