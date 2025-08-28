import { ChevronDown, Code, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "MERN Stack Developer";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  const handleDownloadResume = () => {
    // Implementation for resume download
    console.log("Download resume clicked");
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
      <div className="absolute inset-0">
        {/* Enhanced floating elements */}
        <div className="floating-element absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm border border-white/20"></div>
        <div className="floating-element absolute top-40 right-20 w-12 h-12 bg-white/20 rounded-lg rotate-slow backdrop-blur-sm"></div>
        <div className="floating-element absolute bottom-32 left-1/4 w-8 h-8 bg-white/15 rounded-full animate-pulse-slow"></div>
        <div className="floating-element absolute bottom-20 right-1/3 w-20 h-20 bg-white/10 rounded-xl backdrop-blur-sm border border-white/30"></div>
        <div className="floating-element absolute top-1/3 right-10 w-6 h-6 bg-yellow-300/30 rounded-full animate-float-fast"></div>
        <div className="floating-element absolute bottom-1/3 left-20 w-14 h-14 bg-blue-300/20 rounded-lg animate-float-slow rotate-slow"></div>
        
        {/* Sparkle effects */}
        <Sparkles className="absolute top-1/4 left-1/3 text-white/20 text-4xl animate-pulse-slow" />
        <Sparkles className="absolute bottom-1/4 right-1/4 text-yellow-300/30 text-2xl animate-float" />
        <Code className="absolute top-1/2 left-10 text-white/10 text-6xl rotate-slow" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          <div className="animate-scaleIn">
            <div className="inline-block p-4 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
              <Code className="text-4xl text-white" />
            </div>
          </div>
          
          <div className="animate-slideInLeft">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Hi, I'm <span className="gradient-text">Muhammad Hamza</span>
            </h1>
          </div>
          
          <div className="animate-slideInRight">
            <div className="text-xl md:text-3xl text-white/90 mb-4 h-12 flex items-center justify-center">
              <span className="border-r-2 border-white animate-blinkCursor pr-2">
                {displayedText}
              </span>
            </div>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              with 3+ years of experience building scalable web applications
            </p>
          </div>
          
          <div className="animate-slideUp flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleDownloadResume}
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-500 transform hover:scale-110 hover:shadow-2xl group"
              data-testid="button-download-resume"
            >
              <span className="mr-2">📄</span>
              Download Resume
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
            </Button>
            <a
              href="#projects"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-500 inline-block transform hover:scale-110 hover:shadow-2xl relative group overflow-hidden"
              data-testid="link-view-work"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm border border-white/20">
          <ChevronDown className="text-white text-2xl" />
        </div>
      </div>
    </section>
  );
}
