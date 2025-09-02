import { ChevronDown, Code, Sparkles, Terminal, Brackets, Zap, GitBranch, Database, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const roles = [
    "MERN Stack Developer",
    "Full Stack Engineer", 
    "React Native Developer",
    "AI Integration Expert"
  ];
  const fullText = roles[currentRoleIndex];
  
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    
    const typeText = () => {
      const currentText = roles[currentRoleIndex];
      
      if (!isDeleting && index < currentText.length) {
        setDisplayedText(currentText.slice(0, index + 1));
        index++;
        setTimeout(typeText, 150);
      } else if (!isDeleting && index === currentText.length) {
        setTimeout(() => {
          isDeleting = true;
          typeText();
        }, 3000);
      } else if (isDeleting && index > 0) {
        setDisplayedText(currentText.slice(0, index - 1));
        index--;
        setTimeout(typeText, 75);
      } else if (isDeleting && index === 0) {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        isDeleting = false;
        setTimeout(typeText, 500);
      }
    };
    
    typeText();
  }, [currentRoleIndex]);

  const handleDownloadResume = () => {
    // Implementation for resume download
    console.log("Download resume clicked");
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        {/* Enhanced coding-themed floating elements */}
        <div className="floating-element absolute top-20 left-10 w-16 h-16 bg-white/10 dark:bg-white/5 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center">
          <Terminal className="text-white/50 w-8 h-8" />
        </div>
        <div className="floating-element absolute top-40 right-20 w-12 h-12 bg-white/20 dark:bg-white/10 rounded-lg rotate-slow backdrop-blur-sm flex items-center justify-center">
          <Brackets className="text-white/60 w-6 h-6" />
        </div>
        <div className="floating-element absolute bottom-32 left-1/4 w-10 h-10 bg-white/15 dark:bg-white/8 rounded-full animate-pulse-slow flex items-center justify-center">
          <GitBranch className="text-white/50 w-5 h-5" />
        </div>
        <div className="floating-element absolute bottom-20 right-1/3 w-20 h-20 bg-white/10 dark:bg-white/5 rounded-xl backdrop-blur-sm border border-white/30 flex items-center justify-center">
          <Database className="text-white/40 w-10 h-10" />
        </div>
        <div className="floating-element absolute top-1/3 right-10 w-8 h-8 bg-yellow-300/30 dark:bg-yellow-500/20 rounded-full animate-float-fast flex items-center justify-center">
          <Zap className="text-yellow-300/70 w-4 h-4" />
        </div>
        <div className="floating-element absolute bottom-1/3 left-20 w-14 h-14 bg-blue-300/20 dark:bg-blue-500/15 rounded-lg animate-float-slow rotate-slow flex items-center justify-center">
          <Cpu className="text-blue-300/60 w-7 h-7" />
        </div>
        <div className="floating-element absolute top-60 left-1/2 w-6 h-6 bg-green-300/30 dark:bg-green-500/20 rounded-full animate-float flex items-center justify-center">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
        </div>
        
        {/* Enhanced sparkle and code effects */}
        <Sparkles className="absolute top-1/4 left-1/3 text-white/20 dark:text-white/10 text-4xl animate-pulse-slow" />
        <Sparkles className="absolute bottom-1/4 right-1/4 text-yellow-300/30 dark:text-yellow-400/20 text-2xl animate-float" />
        <Code className="absolute top-1/2 left-10 text-white/10 dark:text-white/5 text-6xl rotate-slow" />
        
        {/* Matrix-style falling code elements */}
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-green-400/30 to-transparent animate-float-slow"></div>
        <div className="absolute top-0 right-1/3 w-px h-24 bg-gradient-to-b from-transparent via-blue-400/30 to-transparent animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-0 left-3/4 w-px h-20 bg-gradient-to-b from-transparent via-purple-400/30 to-transparent animate-float-fast" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          <div className="animate-scaleIn">
            <div className="inline-block p-6 bg-white/10 dark:bg-white/5 rounded-2xl mb-6 backdrop-blur-sm border border-white/20 relative group">
              <Code className="text-5xl text-white group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
          
          <div className="animate-slideInLeft">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">Muhammad Hamza</span>
            </h1>
          </div>
          
          <div className="animate-slideInRight">
            <div className="text-xl md:text-3xl text-white/90 mb-4 h-12 flex items-center justify-center">
              <span className="font-mono">
                <span className="text-green-400">&gt;</span>
                <span className="mx-2">{displayedText}</span>
                <span className="border-r-2 border-cyan-400 animate-pulse">|</span>
              </span>
            </div>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              <span className="text-cyan-300 font-mono">//</span> 3+ years of experience building scalable, modern web applications
            </p>
          </div>
          
          <div className="animate-slideUp flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleDownloadResume}
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/25 group relative overflow-hidden"
              data-testid="button-download-resume"
            >
              <Terminal className="mr-2 w-5 h-5" />
              <span>Download Resume</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/30 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
            </Button>
            <a
              href="#projects"
              className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-xl font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-500 inline-block transform hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/25 relative group overflow-hidden"
              data-testid="link-view-work"
            >
              <Code className="inline mr-2 w-5 h-5" />
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="bg-white/10 dark:bg-white/5 p-3 rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 cursor-pointer group">
          <ChevronDown className="text-white text-2xl group-hover:text-cyan-400 transition-colors duration-300" />
        </div>
      </div>
    </section>
  );
}
