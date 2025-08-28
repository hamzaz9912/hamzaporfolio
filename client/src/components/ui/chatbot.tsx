import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
      text: "Hi! I'm Muhammad Hamza's AI assistant. How can I help you learn more about my skills and projects?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes("experience") || message.includes("years")) {
      return "Muhammad has 3+ years of experience in MERN stack development, specializing in React.js, Node.js, MongoDB, and Express.js. He's built over 50+ projects including e-commerce platforms, chat applications, and mobile apps.";
    } else if (message.includes("skills") || message.includes("technologies")) {
      return "Muhammad is expert in MERN stack (MongoDB, Express.js, React.js, Node.js), JavaScript, HTML5, CSS3, React Native, AWS, Docker, and Git. He also has experience with AI integration and Web3 technologies.";
    } else if (message.includes("projects") || message.includes("portfolio")) {
      return "Muhammad has completed amazing projects including: E-commerce platforms with payment integration, Real-time chat applications, AI-integrated web apps, Web3 decentralized applications, and the BusCount React Native mobile app. You can explore all projects in the portfolio section!";
    } else if (message.includes("contact") || message.includes("hire") || message.includes("work")) {
      return "You can contact Muhammad through WhatsApp (+92 300 1234567), LinkedIn, or GitHub. He's available for freelance projects, full-time opportunities, and consulting work. Feel free to reach out!";
    } else if (message.includes("buscount") || message.includes("mobile") || message.includes("app")) {
      return "BusCount is Muhammad's React Native mobile application for bus transportation management. It features real-time tracking, route optimization, and user-friendly interface for both passengers and operators.";
    } else if (message.includes("ai") || message.includes("artificial intelligence")) {
      return "Muhammad has experience integrating AI technologies into web applications, including machine learning models, natural language processing, and AI-powered user interfaces. He stays updated with the latest AI trends and implementations.";
    } else if (message.includes("web3") || message.includes("blockchain")) {
      return "Muhammad has worked on Web3 projects involving blockchain technology, smart contracts, and decentralized applications (DApps). He understands the fundamentals of cryptocurrency, NFTs, and DeFi applications.";
    } else if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return "Hello! Welcome to Muhammad Hamza's portfolio. I'm here to help you learn about his skills, experience, and projects. What would you like to know?";
    } else if (message.includes("thanks") || message.includes("thank you")) {
      return "You're welcome! If you have any more questions about Muhammad's work or want to get in touch, feel free to ask. Have a great day!";
    } else {
      return "That's a great question! Muhammad is a passionate MERN stack developer with expertise in modern web technologies. You can ask me about his experience, skills, projects, or how to contact him. What specific area interests you most?";
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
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
      <div className={`fixed bottom-24 left-6 z-50 transition-all duration-500 ${
        isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
      }`}>
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-primary to-accent text-white p-4 rounded-full shadow-2xl hover:shadow-primary/25 transition-all duration-300 transform hover:scale-110 group animate-float"
          data-testid="button-open-chat"
        >
          <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
        </Button>
      </div>

      {/* Chat Window */}
      <div className={`fixed bottom-6 left-6 w-80 h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl z-50 transition-all duration-500 transform ${
        isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 translate-y-10'
      }`}>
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

        {/* Input */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl bg-white dark:bg-gray-800">
          <div className="flex space-x-2">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about Muhammad's work..."
              className="flex-1 rounded-xl border-gray-300 dark:border-gray-600"
              data-testid="input-chat-message"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="bg-gradient-to-r from-primary to-accent text-white rounded-xl px-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}