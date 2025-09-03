import { ChevronDown, Code, Sparkles, Terminal, Brackets, Zap, GitBranch, Database, Cpu, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const roles = [
    "MERN Stack Developer",
    "Full Stack Engineer", 
    "React Native Developer",
    "AI Integration Expert"
  ];

  // Carousel slides showcasing portfolio highlights
  const portfolioSlides = [
    {
      id: 1,
      title: "3+ Years Experience",
      subtitle: "From React Native to Full Stack",
      description: "Journey from Kodex Tech intern to Software Engineer at Built in Logix",
      background: "from-blue-600 via-purple-600 to-cyan-600",
      icon: <Terminal className="w-12 h-12" />,
      stats: ["20+ Projects", "4 Companies", "MERN Stack Expert"]
    },
    {
      id: 2,
      title: "AI-Powered Solutions",
      subtitle: "Modern Web Applications",
      description: "Specializing in intelligent chatbots and AI integration for enhanced user experiences",
      background: "from-purple-600 via-pink-600 to-orange-600",
      icon: <Sparkles className="w-12 h-12" />,
      stats: ["OpenAI Integration", "Smart Chatbots", "Interactive UIs"]
    },
    {
      id: 3,
      title: "Full Stack Mastery",
      subtitle: "MERN Stack Excellence",
      description: "Expert in MongoDB, Express.js, React.js, Node.js with TypeScript and modern tooling",
      background: "from-green-600 via-blue-600 to-purple-600",
      icon: <Database className="w-12 h-12" />,
      stats: ["React.js", "Node.js", "TypeScript"]
    }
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
        }, 5000);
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

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioSlides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, []);

  const handleDownloadResume = () => {
    // Implementation for resume download
    console.log("Download resume clicked");
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + portfolioSlides.length) % portfolioSlides.length);
  };

  const currentSlideData = portfolioSlides[currentSlide];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.background} dark:from-slate-900 dark:via-purple-900 dark:to-slate-900`}
        />
      </AnimatePresence>

      {/* Floating Elements */}
      <div className="absolute inset-0">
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
        
        {/* Matrix-style falling code elements */}
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-green-400/30 to-transparent animate-float-slow"></div>
        <div className="absolute top-0 right-1/3 w-px h-24 bg-gradient-to-b from-transparent via-blue-400/30 to-transparent animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-0 left-3/4 w-px h-20 bg-gradient-to-b from-transparent via-purple-400/30 to-transparent animate-float-fast" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Main Content */}
            <div className="text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center space-x-4">
                  <div className="p-4 bg-white/10 dark:bg-white/5 rounded-2xl backdrop-blur-sm border border-white/20 group">
                    <Code className="text-4xl text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-left">
                    <div className="text-white/70 text-sm font-medium">👋 Hello, I'm</div>
                    <div className="text-2xl font-bold text-white">Muhammad Hamza</div>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                    Full Stack
                  </span>
                  <br />
                  Developer
                </h1>
                
                <div className="text-xl md:text-2xl text-white/90 h-12 flex items-center justify-center lg:justify-start">
                  <span className="font-mono">
                    <span className="text-green-400">&gt;</span>
                    <span className="mx-2">{displayedText}</span>
                    <span className="border-r-2 border-cyan-400 animate-pulse">|</span>
                  </span>
                </div>
                
                <p className="text-lg text-white/80 max-w-xl">
                  <span className="text-cyan-300 font-mono">//</span> 3+ years of experience building scalable, modern web applications with MERN stack and AI integration
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button
                    onClick={handleDownloadResume}
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 group relative overflow-hidden"
                    data-testid="button-download-resume"
                  >
                    <Terminal className="mr-2 w-5 h-5" />
                    <span>Download Resume</span>
                  </Button>
                  <a
                    href="#projects"
                    className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-xl font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-500 inline-flex items-center justify-center transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/25"
                    data-testid="link-view-work"
                  >
                    <Code className="mr-2 w-5 h-5" />
                    <span>View My Work</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Portfolio Carousel */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                {/* Carousel Container */}
                <div className="relative bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 overflow-hidden group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.5 }}
                      className="text-center space-y-6"
                    >
                      {/* Icon */}
                      <div className="flex justify-center">
                        <div className="p-6 bg-white/20 rounded-2xl text-white">
                          {currentSlideData.icon}
                        </div>
                      </div>
                      
                      {/* Content */}
                       <div>

                         <h3 className="text-ellipsis  font-bold text-xl text-red-50 mb-2">
                           
                           {
                          
                           }
                            </h3>


          
                       </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">
                          {currentSlideData.title}
                        </h3>
                        <p className="text-xl text-cyan-300 mb-4">
                          {currentSlideData.subtitle}
                        </p>
                        <p className="text-white/80 leading-relaxed mb-6">
                          {currentSlideData.description}
                        </p>
                        
                        {/* Stats */}
                        <div className="flex flex-wrap justify-center gap-3">
                          {currentSlideData.stats.map((stat, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium text-white border border-white/30"
                            >
                              {stat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Navigation Buttons */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                    data-testid="carousel-prev"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
                    data-testid="carousel-next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Carousel Indicators */}
                <div className="flex justify-center space-x-2 mt-6">
                  {portfolioSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-white shadow-lg' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                      data-testid={`carousel-dot-${index}`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="bg-white/10 dark:bg-white/5 p-3 rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 cursor-pointer group animate-bounce">
          <ChevronDown className="text-white text-2xl group-hover:text-cyan-400 transition-colors duration-300" />
        </div>
      </motion.div>
    </section>
  );
}