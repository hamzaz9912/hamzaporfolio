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
      // Smart fallback responses based on user input
      return getSmartFallbackResponse(userMessage);
    } finally {
      setIsTyping(false);
    }
  };

  const getSmartFallbackResponse = (userMessage: string): string => {
    const messageLower = userMessage.toLowerCase();
    
    if (messageLower.includes('experience') || messageLower.includes('work')) {
      return "💼 Muhammad Hamza has 3+ years of experience as a Full Stack Developer specializing in MERN stack (MongoDB, Express.js, React.js, Node.js). He's worked on various projects including e-commerce platforms, real-time chat applications, and AI-powered web solutions.";
    }
    
    if (messageLower.includes('project') || messageLower.includes('portfolio')) {
      return "🚀 Hamza has built impressive projects including:\n\n• E-commerce platforms with payment integration\n• Real-time chat applications using WebSocket\n• AI-powered recommendation systems\n• Mobile apps with React Native\n• Web3 and blockchain applications\n\nCheck out his Projects section for detailed case studies!";
    }
    
    if (messageLower.includes('skill') || messageLower.includes('technology') || messageLower.includes('tech')) {
      return "🛠️ Muhammad Hamza's technical expertise includes:\n\n• Frontend: React.js, TypeScript, Tailwind CSS, Next.js\n• Backend: Node.js, Express.js, MongoDB, PostgreSQL\n• Mobile: React Native, Expo\n• AI/ML: OpenAI integration, TensorFlow.js\n• Web3: Ethereum, Smart Contracts, Solidity\n• DevOps: Docker, AWS, Vercel, Git";
    }
    
    if (messageLower.includes('contact') || messageLower.includes('hire') || messageLower.includes('collaborate')) {
      return "📞 Ready to collaborate? You can reach Muhammad Hamza through:\n\n• Email: Contact form on this website\n• LinkedIn: Professional networking\n• GitHub: Check out his code repositories\n\nHe's always excited about new opportunities and interesting projects!";
    }
    
    if (messageLower.includes('education') || messageLower.includes('background')) {
      return "🎓 Muhammad Hamza is a passionate self-taught developer who continuously learns new technologies. He stays updated with the latest trends in web development, AI, and blockchain technology through hands-on projects and continuous learning.";
    }
    
    // Default fallback
    return "🤖 I'm currently offline, but I'd love to help you learn about Muhammad Hamza! He's a skilled MERN stack developer with expertise in React, Node.js, mobile development, and AI integration. Try asking about his projects, skills, or experience, or feel free to explore his portfolio directly!";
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
            className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto w-auto sm:w-96 h-[32rem] max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl shadow-2xl z-50 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
          >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white p-5 rounded-t-3xl flex items-center justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
          <div className="flex items-center space-x-3 relative z-10">
            <motion.div 
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Bot className="w-5 h-5" />
            </motion.div>
            <div>
              <h3 className="font-semibold text-lg">Hamza's AI Assistant</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-xs text-white/90 font-medium">Online & Ready</p>
              </div>
            </div>
          </div>
          <motion.button
            onClick={() => setIsOpen(false)}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-200 relative z-10"
            data-testid="button-close-chat"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-gray-50/80 to-blue-50/30 dark:from-gray-900/80 dark:to-gray-800/30 scrollbar-thin scrollbar-thumb-blue-300 dark:scrollbar-thumb-gray-600">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-[85%] rounded-2xl p-4 shadow-lg backdrop-blur-sm ${
                message.isBot 
                  ? 'bg-white/90 dark:bg-gray-700/90 text-foreground border border-blue-200/50 dark:border-gray-600/50' 
                  : 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white border border-blue-300/30'
              }`}>
                <div className="flex items-start space-x-3">
                  {message.isBot && (
                    <div className="w-7 h-7 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mt-0.5">
                      <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                  )}
                  {!message.isBot && (
                    <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed font-medium">{message.text}</p>
                    <p className="text-xs mt-2 opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white/90 dark:bg-gray-700/90 rounded-2xl p-4 shadow-lg backdrop-blur-sm border border-blue-200/50 dark:border-gray-600/50">
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">AI is thinking</span>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 pb-3 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-medium">Quick suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-full border border-blue-200/70 dark:border-blue-700/70 transition-all duration-200 font-medium backdrop-blur-sm"
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 rounded-b-3xl bg-gradient-to-r from-white/80 to-blue-50/50 dark:from-gray-900/80 dark:to-gray-800/50 backdrop-blur-xl">
          <div className="flex space-x-3 items-end">
            <div className="flex-1 relative">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="💬 Ask me about Hamza's projects, skills, or anything else..."
                className="w-full rounded-2xl border-blue-200/70 dark:border-gray-600/70 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-200 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                data-testid="input-chat-message"
              />
              {inputText && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                </motion.div>
              )}
            </div>
            <motion.button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-2xl p-3 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 relative overflow-hidden group"
              data-testid="button-send-message"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Send className="w-5 h-5 relative z-10" />
            </motion.button>
          </div>
          <div className="mt-2 px-1">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Powered by AI • Always learning about Hamza's work
            </p>
          </div>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}