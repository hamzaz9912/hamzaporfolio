import { SiWhatsapp, SiLinkedin, SiGithub } from "react-icons/si";
import { useState, useEffect } from "react";

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-6 right-6 flex flex-col space-y-4 z-50 transition-all duration-500 ${
      isVisible ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-20'
    }`}>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn text-white p-4 rounded-full shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float group relative overflow-hidden"
        style={{ animationDelay: '0.1s' }}
        data-testid="link-whatsapp"
      >
        <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        <SiWhatsapp className="text-2xl relative z-10 group-hover:animate-pulse" />
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
      </a>
      
      {/* LinkedIn Button */}
      <a
        href="https://linkedin.com/in/muhammad-hamza"
        target="_blank"
        rel="noopener noreferrer"
        className="linkedin-btn text-white p-4 rounded-full shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float group relative overflow-hidden"
        style={{ animationDelay: '0.2s' }}
        data-testid="link-linkedin"
      >
        <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        <SiLinkedin className="text-2xl relative z-10 group-hover:animate-pulse" />
      </a>
      
      {/* GitHub Button */}
      <a
        href="https://github.com/muhammad-hamza"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn text-white p-4 rounded-full shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float group relative overflow-hidden"
        style={{ animationDelay: '0.3s' }}
        data-testid="link-github"
      >
        <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        <SiGithub className="text-2xl relative z-10 group-hover:animate-spin-slow" />
      </a>
      
      {/* Contact Label */}
      <div className="bg-gray-800/90 text-white px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute right-20 top-1/2 transform -translate-y-1/2 whitespace-nowrap">
        Let's Connect!
      </div>
    </div>
  );
}
