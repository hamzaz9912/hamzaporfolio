import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleDownloadResume = () => {
    // Implementation for resume download
    console.log("Download resume clicked");
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
      <div className="absolute inset-0">
        {/* Floating elements for animation */}
        <div className="floating-element absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full"></div>
        <div className="floating-element absolute top-40 right-20 w-12 h-12 bg-white/20 rounded-lg"></div>
        <div className="floating-element absolute bottom-32 left-1/4 w-8 h-8 bg-white/15 rounded-full"></div>
        <div className="floating-element absolute bottom-20 right-1/3 w-20 h-20 bg-white/10 rounded-xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fadeIn">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Hi, I'm <span className="text-yellow-300">Muhammad Hamza</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            MERN Stack Developer with 3+ years of experience building scalable web applications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleDownloadResume}
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              data-testid="button-download-resume"
            >
              Download Resume
            </Button>
            <a
              href="#projects"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 inline-block"
              data-testid="link-view-work"
            >
              View My Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white text-2xl" />
      </div>
    </section>
  );
}
